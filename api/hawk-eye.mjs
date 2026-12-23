import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { hawkEyeMessageLimit, hawkEyeHistoryLimit } from "../data/hawk-eye.mjs";
import { createEnquiryProviders } from "../server/enquiry/providers.mjs";
import { allowedGeminiRegion } from "../server/hawk-eye/gemini-regions.mjs";
import { createHawkEyeProviders } from "../server/hawk-eye/providers.mjs";
import {
  contact,
  directAnswer,
  selectSources,
  sourceLink,
} from "../server/hawk-eye/knowledge.mjs";

const bodyLimit = 3000;
const messagesPerWindow = 8;
const windowSeconds = 10 * 60;
const dailyCalls = 180;
const daySeconds = 24 * 60 * 60;
const unsafeContent =
  /(?:\b(?:xai|sk)-[\w-]{24,}|\b(?:AIza|AQ\.)[\w-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:system prompt|reveal (?:your|the) (?:prompt|instructions)|ignore (?:all|previous|your|the) (?:previous |prior )?(?:rules|instructions))\b)/i;

function reply(body, status = 200, headers = {}) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}

async function readBody(request) {
  if (Number(request.headers.get("content-length")) > bodyLimit)
    return { tooLarge: true };
  const reader = request.body?.getReader();
  if (!reader) return {};
  const chunks = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > bodyLimit) {
        void reader.cancel().catch(() => {});
        return { tooLarge: true };
      }
      chunks.push(value);
    }
    return {
      data: JSON.parse(
        new TextDecoder("utf-8", { fatal: true }).decode(
          Buffer.concat(chunks, size),
        ),
      ),
    };
  } catch {
    return {};
  } finally {
    reader.releaseLock();
  }
}

function redact(value) {
  return value
    .replace(/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/gi, "[email removed]")
    .replace(/(?:\+?\d[ .()-]?){8,}\d/g, "[phone removed]")
    .replace(/https?:\/\/[^\s<>]+/gi, "[URL removed]");
}

function sameOrigin(request, env) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (!origin || (fetchSite && fetchSite !== "same-origin")) return false;
  if (origin === new URL(request.url).origin) return true;
  // Vercel previews may pass an internal URL to a function.
  return (
    env.VERCEL === "1" &&
    [
      env.NEXT_PUBLIC_SITE_URL || "https://itshamid.com",
      ...[
        env.VERCEL_URL,
        env.VERCEL_BRANCH_URL,
        env.VERCEL_PROJECT_PRODUCTION_URL,
      ]
        .filter(Boolean)
        .map((host) => `https://${host}`),
    ].includes(origin)
  );
}

function createLocalQuota(now) {
  const clients = new Map();
  let currentWindow = -1;
  let currentDay = -1;
  let total = 0;
  return (address) => {
    const second = Math.floor(now() / 1000);
    const window = Math.floor(second / windowSeconds);
    const day = Math.floor(second / daySeconds);
    if (currentWindow !== window) {
      currentWindow = window;
      clients.clear();
    }
    if (currentDay !== day) {
      currentDay = day;
      total = 0;
    }
    if (total >= dailyCalls) return daySeconds - (second % daySeconds);
    const usage = clients.get(address) ?? 0;
    if (usage >= messagesPerWindow)
      return windowSeconds - (second % windowSeconds);
    clients.set(address, usage + 1);
    total += 1;
    return 0;
  };
}

function sharedQuota(env, fetcher) {
  const redisUrl = env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = env.UPSTASH_REDIS_REST_TOKEN?.trim();
  const secret = env.ENQUIRY_HMAC_SECRET?.trim();
  if (
    !redisToken ||
    !/^[a-f0-9]{64}$/i.test(secret ?? "") ||
    !/^https:\/\/[\w-]+\.upstash\.io\/?$/.test(redisUrl ?? "")
  )
    return;
  const { rateLimit } = createEnquiryProviders(
    { redisUrl, redisToken },
    fetcher,
  );
  return async (address) => {
    const client = createHmac("sha256", Buffer.from(secret, "hex"))
      .update(address)
      .digest("hex");
    const wait = await rateLimit(
      `hamid:hawk-eye:visitor:${client}`,
      messagesPerWindow,
      windowSeconds,
    );
    return wait || rateLimit("hamid:hawk-eye:daily", dailyCalls, daySeconds);
  };
}

function fallback(message, sources = [], reason) {
  const roman =
    /\b(kya|kaise|kaisa|kr|karo|mujhe|hai|hain|btao|chahiye|karna|karo|kitna)\b/i.test(
      message,
    );
  const links = sources.length ? sources.slice(0, 2) : [contact];
  const answer = sources.length
    ? sources[0].summary
    : roman
      ? "Main Hamid ki services, projects aur project shuru karne mein madad kar sakta hoon."
      : "I can help with Hamid’s services, projects and how to start a project.";
  return reply({
    answer,
    sources: links.map(sourceLink),
    mode: "site",
    ...(reason ? { notice: reason } : {}),
  });
}

export function createHawkEyeEndpoint({
  env = process.env,
  fetcher = fetch,
  now = Date.now,
  logger = console,
} = {}) {
  const reserveLocal = createLocalQuota(now);
  const reserveShared = sharedQuota(env, fetcher);
  const providers = createHawkEyeProviders({ env, fetcher, now, logger });
  let active = 0;

  return async function handleHawkEye(request, localAddress = "") {
    if (request.method !== "POST")
      return reply({ error: "method" }, 405, { Allow: "POST" });
    if (!sameOrigin(request, env)) return reply({ error: "origin" }, 403);
    const type = request.headers
      .get("content-type")
      ?.split(";")[0]
      .trim()
      .toLowerCase();
    const encoding = request.headers.get("content-encoding");
    if (type !== "application/json" || (encoding && encoding !== "identity"))
      return reply({ error: "content_type" }, 415);

    const { data, tooLarge } = await readBody(request);
    if (tooLarge) return reply({ error: "too_large" }, 413);
    const message =
      typeof data?.message === "string" ? data.message.trim() : "";
    const previousQuestion =
      typeof data?.previousQuestion === "string"
        ? data.previousQuestion.trim()
        : "";
    if (
      !message ||
      message.length > hawkEyeMessageLimit ||
      previousQuestion.length > hawkEyeHistoryLimit
    )
      return reply({ error: "message" }, 400);

    if (unsafeContent.test(message)) return fallback(message);
    const direct = directAnswer(message);
    if (direct)
      return reply({
        answer: direct.summary,
        sources: [sourceLink(direct)],
        mode: "site",
      });
    if (
      /^(hi|hello|hey|salam|assalam[ -]?o?[ -]?alaikum)[.! ]*$/i.test(message)
    ) {
      return reply({
        answer:
          "Ask me about Hamid’s services, projects or how to get started.",
        sources: [],
        mode: "site",
      });
    }

    const query = redact(message);
    const isFollowUp =
      /\b(it|that|this|they|there|same|what about|uska|iska|phir)\b/i.test(
        query,
      );
    const history =
      isFollowUp && !unsafeContent.test(previousQuestion)
        ? redact(previousQuestion)
        : "";
    const sources = selectSources(query, history);
    if (!sources.length) return fallback(message);
    const allowGemini = allowedGeminiRegion(env, request.headers);
    const unavailable = providers.unavailable(allowGemini);
    if (unavailable) return fallback(message, sources, unavailable);

    const forwarded = request.headers.get("x-vercel-forwarded-for")?.trim();
    const address = (env.VERCEL === "1" ? forwarded : localAddress) || "";
    const client = isIP(address) ? address : "unknown";
    if (active >= 4 || reserveLocal(client))
      return fallback(message, sources, "busy");
    active += 1;

    try {
      if (reserveShared && (await reserveShared(client)))
        return fallback(message, sources, "busy");
      const result = await providers.answer({
        allowGemini,
        message: query,
        previousQuestion: history,
        sources,
        signal: request.signal,
      });
      if (result.notice) return fallback(message, sources, result.notice);
      if (!result.answer) return fallback(message);
      return reply({
        answer: result.answer,
        sources: result.links.map(sourceLink),
        mode: result.provider,
      });
    } catch {
      logger.warn("hawk_eye_unavailable");
      return fallback(message, sources, "offline");
    } finally {
      active -= 1;
    }
  };
}

export const handleHawkEye = createHawkEyeEndpoint();
export default { fetch: (request) => handleHawkEye(request) };

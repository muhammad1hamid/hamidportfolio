import assert from "node:assert/strict";
import test from "node:test";
import { createHawkEyeEndpoint } from "../api/hawk-eye.mjs";

const origin = "https://itshamid.com";
const question =
  "Can Hamid build a site for a real estate business with property filters?";
const credentials = {
  GEMINI_API_KEY: "gemini-fixture",
  XAI_API_KEY: "grok-fixture",
};
const text = JSON.stringify({
  answer:
    "Hamid builds real estate websites and has a property discovery demo with search filters.",
  sources: [1],
});
const geminiReply = () =>
  Response.json({
    candidates: [{ finishReason: "STOP", content: { parts: [{ text }] } }],
  });
const grokReply = () =>
  Response.json({
    status: "completed",
    output: [{ type: "message", content: [{ type: "output_text", text }] }],
  });
const quota = (headers, details) =>
  Response.json(
    {
      error: { status: "RESOURCE_EXHAUSTED", details },
    },
    { status: 429, headers },
  );

function setup(
  plans,
  { env = credentials, time = Date.parse("2026-12-23T07:00:00Z") } = {},
) {
  let now = time;
  const calls = [];
  const endpoint = createHawkEyeEndpoint({
    env,
    now: () => now,
    logger: { warn() {} },
    fetcher: async (url, options) => {
      const provider =
        new URL(url).hostname === "generativelanguage.googleapis.com"
          ? "gemini"
          : "grok";
      calls.push({
        provider,
        url,
        headers: options.headers,
        body: JSON.parse(options.body),
      });
      const reply = plans[provider]?.shift();
      assert.ok(reply, "Unexpected provider call");
      return reply();
    },
  });
  return {
    calls,
    advance(ms) {
      now += ms;
    },
    async send(message = question, { country, signal } = {}) {
      const request = new Request(origin + "/api/hawk-eye/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: origin,
          ...(country ? { "x-vercel-ip-country": country } : {}),
        },
        signal,
        body: JSON.stringify({ message }),
      });
      const response = await endpoint(request, "127.0.0.1");
      assert.equal(response.status, 200);
      return response.json();
    },
  };
}

test("Gemini answers first with its own key, bounded generation and trusted site links", async () => {
  const { calls, send } = setup({ gemini: [geminiReply] });
  const result = await send();
  assert.equal(result.mode, "gemini");
  assert.ok(result.sources[0].href.startsWith("/"));
  assert.equal(calls.length, 1);
  assert.equal(calls[0].headers["x-goog-api-key"], credentials.GEMINI_API_KEY);
  assert.equal(calls[0].headers.Authorization, undefined);
  assert.equal(calls[0].body.generationConfig.maxOutputTokens, 170);
  assert.equal(
    calls[0].body.generationConfig.thinkingConfig.thinkingLevel,
    "MINIMAL",
  );
});

test("a quota response switches the same question to Grok and honors Retry-After before Gemini returns", async () => {
  const { calls, advance, send } = setup({
    gemini: [() => quota({ "Retry-After": "30" }), geminiReply],
    grok: [grokReply, grokReply],
  });
  assert.equal((await send()).mode, "grok");
  assert.equal(
    calls[1].headers.Authorization,
    "Bearer " + credentials.XAI_API_KEY,
  );
  assert.equal(calls[1].headers["x-goog-api-key"], undefined);
  assert.equal(calls[1].body.input, calls[0].body.contents[0].parts[0].text);
  assert.equal(
    calls[1].body.instructions,
    calls[0].body.systemInstruction.parts[0].text,
  );
  assert.equal(calls[1].body.max_output_tokens, 170);
  assert.equal(calls[1].body.store, false);
  advance(29_000);
  assert.equal((await send()).mode, "grok");
  advance(1_001);
  assert.equal((await send()).mode, "gemini");
  assert.deepEqual(
    calls.map(({ provider }) => provider),
    ["gemini", "grok", "grok", "gemini"],
  );
});

test("a daily Gemini limit stays paused until its Pacific reset, including when Grok also reaches its limit", async () => {
  const { calls, send, advance } = setup({
    gemini: [
      () =>
        quota({}, [
          {
            "@type": "type.googleapis.com/google.rpc.QuotaFailure",
            violations: [
              { quotaId: "GenerateRequestsPerDayPerProjectPerModel-FreeTier" },
            ],
          },
          {
            "@type": "type.googleapis.com/google.rpc.RetryInfo",
            retryDelay: "15s",
          },
        ]),
      geminiReply,
    ],
    grok: [() => quota({ "Retry-After": "300" })],
  });
  const bothLimited = await send();
  assert.equal(bothLimited.mode, "site");
  assert.equal(bothLimited.notice, "busy");
  advance(120_000);
  assert.equal((await send()).notice, "busy");
  assert.equal(calls.length, 2);
  advance(3_480_001);
  assert.equal((await send()).mode, "gemini");
});

test("provider outages and unavailable billing fall back without repeated requests", async () => {
  const { calls, send } = setup({
    gemini: [() => new Response(null, { status: 503 })],
    grok: [
      () => Response.json({ error: "API credits required" }, { status: 403 }),
    ],
  });
  assert.equal((await send()).notice, "offline");
  assert.equal((await send()).notice, "offline");
  assert.equal(calls.length, 2);
});

test("Gemini safety decisions and deliberate declines are not retried with Grok", async () => {
  const blocked = setup({
    gemini: [
      () => Response.json({ promptFeedback: { blockReason: "SAFETY" } }),
    ],
  });
  const result = await blocked.send();
  assert.equal(result.mode, "site");
  assert.equal(result.notice, undefined);
  assert.equal(blocked.calls.length, 1);
  const declined = setup({
    gemini: [
      () =>
        Response.json({
          candidates: [
            {
              finishReason: "STOP",
              content: { parts: [{ text: '{"answer":"","sources":[]}' }] },
            },
          ],
        }),
    ],
  });
  assert.equal((await declined.send()).mode, "site");
  assert.equal(declined.calls.length, 1);
});

test("FAQ requests, pasted credentials and canceled requests make no model calls", async () => {
  const { calls, send } = setup({});
  assert.equal((await send("Which service fits my project?")).mode, "site");
  assert.equal(
    (
      await send(
        "Can Hamid build an SEO site? My API key is AQ." + "q".repeat(48),
      )
    ).mode,
    "site",
  );
  const controller = new AbortController();
  controller.abort();
  await send(question, { signal: controller.signal });
  assert.equal(calls.length, 0);
});

test("both providers also work independently and Gemini respects the paid-region setting", async () => {
  const grokOnly = setup(
    { grok: [grokReply] },
    { env: { XAI_API_KEY: credentials.XAI_API_KEY } },
  );
  assert.equal((await grokOnly.send()).mode, "grok");
  const free = setup(
    { gemini: [geminiReply], grok: [grokReply] },
    { env: { ...credentials, VERCEL: "1" } },
  );
  assert.equal((await free.send(question, { country: "DE" })).mode, "grok");
  assert.equal((await free.send(question, { country: "PK" })).mode, "gemini");
  const paid = setup(
    { gemini: [geminiReply] },
    { env: { ...credentials, VERCEL: "1", GEMINI_PAID_PROJECT: "true" } },
  );
  assert.equal((await paid.send(question, { country: "GB" })).mode, "gemini");
});

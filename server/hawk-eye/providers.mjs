import { askGemini } from "./gemini.mjs";
import { askGrok } from "./grok.mjs";

// Allow two attempts within the client timeout, even with shared quota checks.
const attemptTimeout = 6500;
const pacificDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

function geminiDailyReset(now) {
  // Midnight Pacific falls on a UTC hour, including on days when DST changes.
  const hour = 60 * 60 * 1000;
  const today = pacificDate.format(now);
  let reset = (Math.floor(now / hour) + 1) * hour;
  while (pacificDate.format(reset) === today) reset += hour;
  return reset;
}

function readyAt(provider, failure, now) {
  const header = failure.retryAfter;
  const headerDelay = header
    ? /^\d+(?:\.\d+)?$/.test(header)
      ? Number(header) * 1000
      : Date.parse(header) - now
    : 0;
  const hint = Math.max(
    Number.isFinite(headerDelay) ? headerDelay : 0,
    (failure.retrySeconds || 0) * 1000,
  );
  const defaultDelay =
    failure.status === 429
      ? 60_000
      : failure.status < 500 && failure.status !== 408
        ? 300_000
        : 20_000;
  const delay =
    failure.status === 429 && hint > 0
      ? Math.max(1000, hint)
      : Math.max(defaultDelay, hint);
  const reset =
    provider === "gemini" && failure.dailyQuota ? geminiDailyReset(now) : 0;
  return Math.max(now + delay, reset);
}

export function createHawkEyeProviders({ env, fetcher, now, logger }) {
  const configured = [
    { id: "gemini", key: env.GEMINI_API_KEY?.trim(), ask: askGemini },
    { id: "grok", key: env.XAI_API_KEY?.trim(), ask: askGrok },
  ].filter(({ key }) => key);
  const paused = new Map();
  const eligible = (allowGemini) =>
    configured.filter(({ id }) => id !== "gemini" || allowGemini);

  function unavailable(allowGemini) {
    const providers = eligible(allowGemini);
    if (providers.some(({ id }) => (paused.get(id)?.until ?? 0) <= now()))
      return null;
    return providers.length &&
      providers.every(({ id }) => paused.get(id)?.status === 429)
      ? "busy"
      : "offline";
  }

  async function answer({
    allowGemini,
    message,
    previousQuestion,
    sources,
    signal,
  }) {
    for (const provider of eligible(allowGemini)) {
      if (signal?.aborted) break;
      const prior = paused.get(provider.id);
      if (prior && prior.until > now()) continue;
      const timeout = AbortSignal.timeout(attemptTimeout);
      const attemptSignal = signal
        ? AbortSignal.any([signal, timeout])
        : timeout;
      let result;
      try {
        result = await provider.ask({
          key: provider.key,
          message,
          previousQuestion,
          sources,
          signal: attemptSignal,
          fetcher,
        });
      } catch {
        if (signal?.aborted) break;
        result = { status: timeout.aborted ? 408 : 502 };
      }
      if (signal?.aborted) break;
      // An intentional refusal or no matching answer also ends this request.
      if (typeof result.answer === "string")
        return { ...result, provider: provider.id };

      logger.warn("hawk_eye_upstream_status", provider.id, result.status);
      const until = readyAt(provider.id, result, now());
      if ((paused.get(provider.id)?.until ?? 0) < until) {
        paused.set(provider.id, { until, status: result.status });
      }
      if (result.stop) break;
    }
    return { notice: unavailable(allowGemini) ?? "offline" };
  }

  return { answer, unavailable };
}

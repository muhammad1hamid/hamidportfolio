import {
  answerSchema,
  declined,
  makeModelPrompt,
  maxAnswerTokens,
  parseModelAnswer,
  readProviderFailure,
} from "./model-answer.mjs";

export const geminiModel = "gemini-3.5-flash-lite";
const blockedReasons = new Set([
  "SAFETY",
  "RECITATION",
  "BLOCKLIST",
  "PROHIBITED_CONTENT",
  "SPII",
  "MODEL_ARMOR",
  "IMAGE_SAFETY",
  "IMAGE_PROHIBITED_CONTENT",
]);

export async function askGemini({
  key,
  message,
  previousQuestion,
  sources,
  signal,
  fetcher,
}) {
  const prompt = makeModelPrompt({ message, previousQuestion, sources });
  const response = await fetcher(
    `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent`,
    {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: prompt.instructions }] },
        contents: [{ role: "user", parts: [{ text: prompt.question }] }],
        generationConfig: {
          maxOutputTokens: maxAnswerTokens,
          thinkingConfig: { thinkingLevel: "MINIMAL" },
          responseMimeType: "application/json",
          responseJsonSchema: answerSchema,
        },
      }),
      redirect: "error",
      signal,
    },
  );

  if (!response.ok) return readProviderFailure(response);
  const result = await response.json();
  const candidate = result.candidates?.[0];
  const blockReason = result.promptFeedback?.blockReason;
  if (
    (blockReason && blockReason !== "BLOCK_REASON_UNSPECIFIED") ||
    blockedReasons.has(candidate?.finishReason)
  )
    return declined;
  if (candidate?.finishReason !== "STOP") return { status: 502 };
  const text = candidate.content?.parts
    ?.filter((part) => !part.thought && typeof part.text === "string")
    .map((part) => part.text)
    .join("");
  return parseModelAnswer(text, sources);
}

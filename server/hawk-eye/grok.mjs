import {
  answerSchema,
  declined,
  makeModelPrompt,
  maxAnswerTokens,
  parseModelAnswer,
  readProviderFailure,
} from "./model-answer.mjs";

export const grokModel = "grok-4.3";

export async function askGrok({
  key,
  message,
  previousQuestion,
  sources,
  signal,
  fetcher,
}) {
  const prompt = makeModelPrompt({ message, previousQuestion, sources });
  const response = await fetcher("https://api.grok.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: grokModel,
      reasoning: { effort: "none" },
      max_output_tokens: maxAnswerTokens,
      store: false,
      instructions: prompt.instructions,
      input: prompt.question,
      text: {
        format: {
          type: "json_schema",
          name: "portfolio_answer",
          schema: answerSchema,
          strict: true,
        },
      },
    }),
    redirect: "error",
    signal,
  });

  if (!response.ok) return readProviderFailure(response);
  const result = await response.json();
  const parts = result.output?.find((item) => item.type === "message")?.content;
  if (
    parts?.some((part) => part.type === "refusal") ||
    /safety|content_filter/i.test(result.incomplete_details?.reason ?? "")
  )
    return declined;
  if (result.status !== "completed") return { status: 502 };
  return parseModelAnswer(
    parts?.find((part) => part.type === "output_text")?.text,
    sources,
  );
}

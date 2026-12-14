import { Effect } from "effect";
import { decodeLlmDecision, LLM_DECISION_JSON_SCHEMA } from "./llmCodec";
import type { LlmDecision } from "./schema";

export interface WorkersAiBinding {
  readonly run: (model: string, inputs: Record<string, unknown>) => Promise<unknown>;
}

export interface WorkersAiConfig {
  readonly binding: WorkersAiBinding;
  readonly model: string;
}

const TIMEOUT_MS = 7000;

function extractWorkersAiText(payload: unknown): string {
  if (typeof payload === "string") return payload;
  if (!payload || typeof payload !== "object") return "";
  const record = payload as Record<string, unknown>;
  if (typeof record.response === "string") return record.response;
  if (record.response && typeof record.response === "object") {
    return JSON.stringify(record.response);
  }
  const choices = record.choices;
  if (Array.isArray(choices) && choices.length > 0) {
    const first = choices[0] as { message?: { content?: unknown } } | undefined;
    if (typeof first?.message?.content === "string") return first.message.content;
  }
  return "";
}

export function callWorkersAiRaw(
  config: WorkersAiConfig,
  systemPrompt: string,
  userPayload: string,
  maxTokens = 420,
  jsonSchema?: Record<string, unknown>,
): Effect.Effect<string, Error> {
  return Effect.tryPromise({
    try: async () => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        const timeoutPromise = new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            reject(new Error("Workers AI request timed out"));
          }, TIMEOUT_MS);
        });
        const responseFormat = jsonSchema
          ? { type: "json_schema", json_schema: jsonSchema }
          : { type: "json_object" };
        const raw = await Promise.race([
          config.binding.run(config.model, {
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPayload },
            ],
            temperature: 0.2,
            max_tokens: maxTokens,
            response_format: responseFormat,
          }),
          timeoutPromise,
        ]);
        const text = extractWorkersAiText(raw).trim();
        if (!text) throw new Error("Empty Workers AI response");
        return text;
      } finally {
        if (timer) clearTimeout(timer);
      }
    },
    catch: (err) => (err instanceof Error ? err : new Error("Workers AI call failed")),
  });
}

export function callWorkersAiDecision(
  config: WorkersAiConfig,
  systemPrompt: string,
  userPayload: string,
): Effect.Effect<LlmDecision, Error> {
  return callWorkersAiRaw(config, systemPrompt, userPayload, 420, LLM_DECISION_JSON_SCHEMA).pipe(
    Effect.flatMap(decodeLlmDecision),
  );
}

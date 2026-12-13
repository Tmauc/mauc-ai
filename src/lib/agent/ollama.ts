import { Effect } from "effect";
import { decodeLlmDecision, LLM_DECISION_JSON_SCHEMA } from "./llmCodec";
import type { LlmDecision } from "./schema";

export interface OllamaConfig {
  readonly baseUrl: string;
  readonly model: string;
}

export function callOllamaRaw(
  config: OllamaConfig,
  systemPrompt: string,
  userPayload: string,
  format: Record<string, unknown> | "json" = "json",
): Effect.Effect<string, Error> {
  const url = `${config.baseUrl.replace(/\/$/, "")}/api/chat`;
  return Effect.tryPromise({
    try: async () => {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: config.model,
          stream: false,
          format,
          options: { temperature: 0.35, num_predict: 360 },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPayload },
          ],
        }),
        signal: AbortSignal.timeout(12_000),
      });
      if (!res.ok) {
        throw new Error(`Ollama status ${res.status}`);
      }
      const data = (await res.json()) as { readonly message?: { readonly content?: string } };
      const text = data.message?.content;
      if (!text) throw new Error("Ollama returned empty message");
      return text;
    },
    catch: (err) => (err instanceof Error ? err : new Error("Ollama request failed")),
  });
}

export function callOllamaDecision(
  config: OllamaConfig,
  systemPrompt: string,
  userPayload: string,
): Effect.Effect<LlmDecision, Error> {
  return callOllamaRaw(config, systemPrompt, userPayload, LLM_DECISION_JSON_SCHEMA).pipe(
    Effect.flatMap(decodeLlmDecision),
  );
}

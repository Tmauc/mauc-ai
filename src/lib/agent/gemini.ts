import { Effect, Schedule } from "effect";
import { decodeLlmDecision } from "./llmCodec";
import type { LlmDecision } from "./schema";

export interface GeminiConfig {
  readonly apiKey: string;
  readonly model: string;
  readonly baseUrl?: string;
}

const GEMINI_RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    inScope: { type: "BOOLEAN" },
    reply: { type: "STRING" },
    action: { type: "STRING", enum: ["none", "open_project", "open_about", "reset_canvas"] },
    targetProjectId: { type: "STRING", nullable: true },
    suggestedProjectId: { type: "STRING", nullable: true },
    mood: { type: "STRING", enum: ["idle", "joy", "surprise", "tap"] },
  },
  required: ["inScope", "reply", "action", "mood"],
};

class TransientGeminiError extends Error {
  readonly transient = true;
}

export function callGeminiRaw(
  config: GeminiConfig,
  systemPrompt: string,
  userPayload: string,
  responseSchema?: Record<string, unknown>,
  maxOutputTokens = 512,
): Effect.Effect<string, Error> {
  const base = (config.baseUrl ?? "https://generativelanguage.googleapis.com").replace(/\/$/, "");
  const url = `${base}/v1beta/models/${encodeURIComponent(config.model)}:generateContent`;

  const requestEffect = Effect.tryPromise({
    try: async () => {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": config.apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: userPayload }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens,
            responseMimeType: "application/json",
            ...(config.model.includes("2.5") ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
            ...(responseSchema ? { responseSchema } : {}),
          },
        }),
        signal: AbortSignal.timeout(7000),
      });

      if (res.status >= 500) {
        throw new TransientGeminiError(`Gemini upstream ${res.status}`);
      }
      if (!res.ok) {
        throw new Error(`Gemini error ${res.status}`);
      }
      const data = (await res.json()) as {
        readonly candidates?: readonly {
          readonly content?: { readonly parts?: readonly { readonly text?: string }[] };
        }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error("Gemini returned empty response");
      return text;
    },
    catch: (err) => (err instanceof Error ? err : new Error("Gemini network failure")),
  });

  return requestEffect.pipe(
    Effect.retry({
      schedule: Schedule.recurs(1),
      while: (err) => err instanceof TransientGeminiError,
    }),
  );
}

export function callGeminiDecision(
  config: GeminiConfig,
  systemPrompt: string,
  userPayload: string,
): Effect.Effect<LlmDecision, Error> {
  return callGeminiRaw(config, systemPrompt, userPayload, GEMINI_RESPONSE_SCHEMA).pipe(
    Effect.flatMap(decodeLlmDecision),
  );
}

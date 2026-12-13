import { Effect, Schema } from "effect";
import { LlmDecisionSchema, type LlmDecision } from "./schema";

export const LLM_DECISION_JSON_SCHEMA = {
  type: "object",
  properties: {
    inScope: { type: "boolean" },
    reply: { type: "string" },
    action: { type: "string", enum: ["none", "open_project", "open_about", "reset_canvas"] },
    targetProjectId: { type: ["string", "null"] },
    suggestedProjectId: { type: ["string", "null"] },
    mood: { type: "string", enum: ["idle", "joy", "surprise", "tap"] },
  },
  required: ["inScope", "reply", "action", "mood"],
} as const;

export function extractJsonObject(raw: string): string {
  const trimmed = raw.trim();
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(trimmed);
  const candidate = fenced?.[1]?.trim() ?? trimmed;
  const first = candidate.indexOf("{");
  const last = candidate.lastIndexOf("}");
  if (first !== -1 && last > first) {
    return candidate.slice(first, last + 1);
  }
  return candidate;
}

const TRAILING_JSON_JUNK_RE = /\s*["'”]*\s*[}{][\s\S]*$/;

export function sanitizeLlmReply(raw: string): string {
  return raw
    .replace(TRAILING_JSON_JUNK_RE, "")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

export function decodeLlmDecision(rawText: string): Effect.Effect<LlmDecision, Error> {
  return Effect.try({
    try: () => JSON.parse(extractJsonObject(rawText)) as unknown,
    catch: () => new Error("LLM returned malformed JSON"),
  }).pipe(
    Effect.flatMap((parsed) =>
      Schema.decodeUnknown(LlmDecisionSchema)(parsed).pipe(
        Effect.map((decision) => ({ ...decision, reply: sanitizeLlmReply(decision.reply) })),
        Effect.mapError(() => new Error("LLM JSON did not match decision schema")),
      ),
    ),
  );
}

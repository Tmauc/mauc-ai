import { Schema } from "effect";

export const LocaleSchema = Schema.Literal("en", "fr", "es", "ja");

const HistoryTurnSchema = Schema.Struct({
  role: Schema.Literal("user", "assistant"),
  content: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(360)),
});

export const AgentRequestSchema = Schema.Struct({
  message: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(220)),
  locale: LocaleSchema,
  activeProject: Schema.optional(Schema.String.pipe(Schema.maxLength(48))),
  history: Schema.optional(Schema.Array(HistoryTurnSchema).pipe(Schema.maxItems(4))),
});

export type AgentRequest = typeof AgentRequestSchema.Type;
export type HistoryTurn = typeof HistoryTurnSchema.Type;

const AgentMoodSchema = Schema.Literal("idle", "joy", "surprise", "tap");
const AgentActionSchema = Schema.Literal("none", "open_project", "open_about", "reset_canvas");

export const LlmDecisionSchema = Schema.Struct({
  inScope: Schema.Boolean,
  reply: Schema.String.pipe(Schema.minLength(2), Schema.maxLength(420)),
  action: AgentActionSchema,
  targetProjectId: Schema.optional(Schema.NullOr(Schema.String.pipe(Schema.maxLength(48)))),
  suggestedProjectId: Schema.optional(Schema.NullOr(Schema.String.pipe(Schema.maxLength(48)))),
  mood: AgentMoodSchema,
});

export type LlmDecision = typeof LlmDecisionSchema.Type;

export interface AgentTraceSpan {
  readonly stage: string;
  readonly durationMs: number;
  readonly detail?: string;
}

export interface AgentResponse {
  readonly reply: string;
  readonly action: typeof AgentActionSchema.Type;
  readonly targetProjectId: string | null;
  readonly suggestedProjectId: string | null;
  readonly mood: typeof AgentMoodSchema.Type;
  readonly status: "answered" | "deflected" | "blocked_injection" | "rate_limited";
  readonly trace: {
    readonly provider: string;
    readonly totalMs: number;
    readonly spans: readonly AgentTraceSpan[];
  };
}

export const TranslateBatchRequestSchema = Schema.Struct({
  sourceLocale: LocaleSchema,
  targetLocale: LocaleSchema,
  entries: Schema.Record({
    key: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(80)),
    value: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(1200)),
  }),
});

export type TranslateBatchRequest = typeof TranslateBatchRequestSchema.Type;

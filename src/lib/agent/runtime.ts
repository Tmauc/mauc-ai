import { Effect } from "effect";
import type { KnowledgeIndex } from "../../knowledge/service";
import { GREETING_RE, inferSuggestedProjectId, runDeterministicDecision } from "./deterministic";
import { callGeminiDecision, type GeminiConfig } from "./gemini";
import { buildAikidoRefusal, postOutputGuard, preInputGuard, sanitizeHistory } from "./guardrails";
import { detectMessageLocale, isProfileQuery } from "./intent";
import { callOllamaDecision, type OllamaConfig } from "./ollama";
import { buildAgentSystemPrompt, buildUntrustedUserPayload } from "./prompt";
import type { AgentRequest, AgentResponse, AgentTraceSpan, LlmDecision } from "./schema";

export interface AgentRuntimeConfig {
  readonly gemini?: GeminiConfig;
  readonly ollama?: OllamaConfig;
  readonly isProd: boolean;
  readonly budgetExceeded?: boolean;
}

function resolveProjectId(
  id: string | null | undefined,
  skip: boolean,
  knowledge: KnowledgeIndex,
): string | null {
  if (skip || !knowledge.isValidProjectId(id)) return null;
  return id ?? null;
}

function finalizeDecision(
  decision: LlmDecision,
  req: AgentRequest,
  knowledge: KnowledgeIndex,
  providerLabel: string,
  spans: AgentTraceSpan[],
  startMs: number,
): AgentResponse {
  const isGreeting = GREETING_RE.test(req.message.trim());
  const isProfile = isProfileQuery(req.message);
  const rawReply = decision.reply.trim();
  const base = postOutputGuard(rawReply, req.locale)
    ? decision
    : runDeterministicDecision(req.message, req.locale, knowledge);

  const skipProject = isGreeting || isProfile;
  const target = resolveProjectId(base.targetProjectId, skipProject, knowledge);
  const explicitSuggest = resolveProjectId(base.suggestedProjectId, skipProject, knowledge);
  const reply = base.reply.trim();
  const inScope = isProfile ? true : base.inScope;
  const suggested =
    explicitSuggest ??
    (skipProject
      ? null
      : inferSuggestedProjectId(reply, req.message, inScope, req.locale, knowledge));

  return {
    reply,
    action: base.action === "open_project" && !target ? "none" : base.action,
    targetProjectId: target,
    suggestedProjectId: suggested,
    mood: isProfile && base.mood === "surprise" ? "idle" : base.mood,
    status: inScope ? "answered" : "deflected",
    trace: { provider: providerLabel, totalMs: Math.round(performance.now() - startMs), spans },
  };
}

export function runAgentPipeline(
  req: AgentRequest,
  knowledge: KnowledgeIndex,
  config: AgentRuntimeConfig,
): Effect.Effect<AgentResponse> {
  return Effect.gen(function* () {
    const startMs = performance.now();
    const spans: AgentTraceSpan[] = [];

    const guardStart = performance.now();
    const guard = preInputGuard(req.message);
    spans.push({ stage: "guard.input", durationMs: Math.round(performance.now() - guardStart) });

    if (!guard.ok) {
      const refusal = buildAikidoRefusal(req.locale, guard.reason, knowledge);
      return {
        reply: refusal.reply,
        action: "none",
        targetProjectId: null,
        suggestedProjectId: refusal.suggestedProjectId,
        mood: "surprise",
        status: "blocked_injection",
        trace: { provider: "guardrail", totalMs: Math.round(performance.now() - startMs), spans },
      };
    }

    const replyLocale = detectMessageLocale(guard.clean, req.locale);
    if (GREETING_RE.test(guard.clean)) {
      const greeting = runDeterministicDecision(guard.clean, replyLocale, knowledge);
      spans.push({ stage: "fast.greeting", durationMs: 0 });
      return finalizeDecision(
        greeting,
        { ...req, locale: replyLocale },
        knowledge,
        "local",
        spans,
        startMs,
      );
    }

    const validActive = knowledge.isValidProjectId(req.activeProject)
      ? req.activeProject
      : undefined;
    const safeHistory = sanitizeHistory(req.history);
    const contextBlock = knowledge.buildContextBlock(guard.clean, replyLocale, validActive);
    const systemPrompt = buildAgentSystemPrompt(replyLocale, contextBlock);
    const userPayload = buildUntrustedUserPayload(guard.clean, safeHistory);

    const llmStart = performance.now();
    let decision: LlmDecision | null = null;
    let providerLabel = "local";

    if (!config.budgetExceeded && config.gemini) {
      const result = yield* Effect.either(
        callGeminiDecision(config.gemini, systemPrompt, userPayload),
      );
      if (result._tag === "Right") {
        decision = result.right;
        providerLabel = config.isProd ? "edge-llm" : `gemini:${config.gemini.model}`;
      }
    }

    if (!decision && !config.budgetExceeded && config.ollama) {
      const result = yield* Effect.either(
        callOllamaDecision(config.ollama, systemPrompt, userPayload),
      );
      if (result._tag === "Right") {
        decision = result.right;
        providerLabel = config.isProd ? "edge-llm" : `ollama:${config.ollama.model}`;
      }
    }

    if (!decision) {
      decision = runDeterministicDecision(guard.clean, replyLocale, knowledge);
      providerLabel = "local";
    }

    spans.push({ stage: "llm", durationMs: Math.round(performance.now() - llmStart) });
    return finalizeDecision(
      decision,
      { ...req, locale: replyLocale },
      knowledge,
      providerLabel,
      spans,
      startMs,
    );
  });
}

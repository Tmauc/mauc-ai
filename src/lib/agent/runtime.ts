import { Effect } from "effect";
import type { KnowledgeIndex } from "../../knowledge/service";
import { runDeterministicDecision } from "./deterministic";
import { callGeminiDecision, type GeminiConfig } from "./gemini";
import { buildAikidoRefusal, postOutputGuard, preInputGuard, sanitizeHistory } from "./guardrails";
import { callOllamaDecision, type OllamaConfig } from "./ollama";
import { buildAgentSystemPrompt, buildUntrustedUserPayload } from "./prompt";
import type { AgentRequest, AgentResponse, AgentTraceSpan, LlmDecision } from "./schema";

export interface AgentRuntimeConfig {
  readonly gemini?: GeminiConfig;
  readonly ollama?: OllamaConfig;
  readonly isProd: boolean;
  readonly budgetExceeded?: boolean;
}

function finalizeDecision(
  decision: LlmDecision,
  req: AgentRequest,
  knowledge: KnowledgeIndex,
  providerLabel: string,
  spans: AgentTraceSpan[],
  startMs: number,
): AgentResponse {
  const safeTarget = knowledge.isValidProjectId(decision.targetProjectId)
    ? (decision.targetProjectId ?? null)
    : null;
  const safeSuggest = knowledge.isValidProjectId(decision.suggestedProjectId)
    ? (decision.suggestedProjectId ?? null)
    : null;

  let reply = decision.reply.trim();
  let status: AgentResponse["status"] = decision.inScope ? "answered" : "deflected";
  let suggested = safeSuggest;

  if (!postOutputGuard(reply, req.locale)) {
    const fallback = buildAikidoRefusal(req.locale, "off_topic", knowledge);
    reply = fallback.reply;
    suggested = fallback.suggestedProjectId;
    status = "deflected";
  }

  return {
    reply,
    action: decision.action === "open_project" && !safeTarget ? "none" : decision.action,
    targetProjectId: safeTarget,
    suggestedProjectId: suggested,
    mood: decision.mood,
    status,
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

    const validActive = knowledge.isValidProjectId(req.activeProject)
      ? req.activeProject
      : undefined;
    const safeHistory = sanitizeHistory(req.history);
    const contextBlock = knowledge.buildContextBlock(guard.clean, req.locale, validActive);
    const systemPrompt = buildAgentSystemPrompt(req.locale, contextBlock);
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
      decision = runDeterministicDecision(guard.clean, req.locale, knowledge);
      providerLabel = "local";
    }

    spans.push({ stage: "llm", durationMs: Math.round(performance.now() - llmStart) });
    return finalizeDecision(decision, req, knowledge, providerLabel, spans, startMs);
  });
}

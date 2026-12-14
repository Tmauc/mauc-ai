import { Effect } from "effect";
import type { KnowledgeIndex } from "../../knowledge/service";
import { GREETING_RE, inferSuggestedProjectId, runDeterministicDecision } from "./deterministic";
import { callGeminiDecision, type GeminiConfig } from "./gemini";
import { buildAikidoRefusal, postOutputGuard, preInputGuard, sanitizeHistory } from "./guardrails";
import { detectMessageLocale, isProfileQuery } from "./intent";
import { callOllamaDecision, type OllamaConfig } from "./ollama";
import { buildAgentSystemPrompt, buildUntrustedUserPayload } from "./prompt";
import type { AgentRequest, AgentResponse, AgentTraceSpan, LlmDecision } from "./schema";
import { callWorkersAiDecision, type WorkersAiConfig } from "./workersAi";

export interface AgentRuntimeConfig {
  readonly workersAi?: WorkersAiConfig;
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
  return !skip && id && knowledge.isValidProjectId(id) && knowledge.getProject(id)?.visible
    ? id
    : null;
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
  const base = postOutputGuard(decision.reply.trim(), req.locale)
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

function queryConfiguredLlm(
  config: AgentRuntimeConfig,
  systemPrompt: string,
  userPayload: string,
): Effect.Effect<{ readonly decision: LlmDecision | null; readonly provider: string }> {
  return Effect.gen(function* () {
    if (config.budgetExceeded) return { decision: null, provider: "local" };
    const candidates: { label: string; run: Effect.Effect<LlmDecision, Error> }[] = [];
    if (config.workersAi) {
      candidates.push({
        label: config.isProd ? "edge-llm" : `workers-ai:${config.workersAi.model}`,
        run: callWorkersAiDecision(config.workersAi, systemPrompt, userPayload),
      });
    }
    if (config.gemini) {
      candidates.push({
        label: config.isProd ? "edge-llm" : `gemini:${config.gemini.model}`,
        run: callGeminiDecision(config.gemini, systemPrompt, userPayload),
      });
    }
    if (!config.isProd && config.ollama) {
      candidates.push({
        label: `ollama:${config.ollama.model}`,
        run: callOllamaDecision(config.ollama, systemPrompt, userPayload),
      });
    }
    for (const candidate of candidates) {
      const res = yield* Effect.either(candidate.run);
      if (res._tag === "Right") return { decision: res.right, provider: candidate.label };
    }
    return { decision: null, provider: "local" };
  });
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
    const localizedReq: AgentRequest = { ...req, locale: replyLocale };
    if (GREETING_RE.test(guard.clean)) {
      const greeting = runDeterministicDecision(guard.clean, replyLocale, knowledge);
      spans.push({ stage: "fast.greeting", durationMs: 0 });
      return finalizeDecision(greeting, localizedReq, knowledge, "local", spans, startMs);
    }

    const validActive = knowledge.isValidProjectId(req.activeProject)
      ? req.activeProject
      : undefined;
    const contextBlock = knowledge.buildContextBlock(guard.clean, replyLocale, validActive);
    const systemPrompt = buildAgentSystemPrompt(replyLocale, contextBlock);
    const userPayload = buildUntrustedUserPayload(guard.clean, sanitizeHistory(req.history));
    const llmStart = performance.now();
    const llm = yield* queryConfiguredLlm(config, systemPrompt, userPayload);
    const decision = llm.decision ?? runDeterministicDecision(guard.clean, replyLocale, knowledge);
    spans.push({ stage: "llm", durationMs: Math.round(performance.now() - llmStart) });
    return finalizeDecision(decision, localizedReq, knowledge, llm.provider, spans, startMs);
  });
}

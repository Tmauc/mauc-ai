import { env as workerEnv } from "cloudflare:workers";
import type { AdminAuthEnv } from "../auth/adminAuth";
import type { D1DatabaseLike } from "../db/d1Driver";
import type { GeminiConfig } from "../agent/gemini";
import type { OllamaConfig } from "../agent/ollama";
import type { WorkersAiBinding, WorkersAiConfig } from "../agent/workersAi";

const DEFAULT_WORKERS_AI_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

export interface AppServerEnv extends AdminAuthEnv {
  readonly DB?: D1DatabaseLike;
  readonly AI?: WorkersAiBinding;
  readonly WORKERS_AI_MODEL?: string;
  readonly SITE_URL?: string;
  readonly GEMINI_API_KEY?: string;
  readonly GEMINI_MODEL?: string;
  readonly OLLAMA_BASE_URL?: string;
  readonly OLLAMA_MODEL?: string;
  readonly RATE_LIMIT_SECRET?: string;
  readonly DAILY_LLM_CALL_CAP?: string;
}

function readString(source: Record<string, unknown>, key: string): string | undefined {
  const val = source[key];
  return typeof val === "string" && val.trim().length > 0 ? val.trim() : undefined;
}

function readWorkersAiBinding(source: Record<string, unknown>): WorkersAiBinding | undefined {
  const candidate = source.AI as { readonly run?: unknown } | undefined;
  return candidate && typeof candidate.run === "function"
    ? (candidate as WorkersAiBinding)
    : undefined;
}

export function normalizeSiteOrigin(raw: string | undefined, fallbackOrigin?: string): string {
  const candidate = raw ?? fallbackOrigin ?? "https://mauc.ai";
  try {
    const parsed = new URL(candidate);
    if ((parsed.protocol === "https:" || parsed.protocol === "http:") && !parsed.username) {
      return parsed.origin;
    }
  } catch {
    // Fall through to safe default
  }
  return "https://mauc.ai";
}

export function parseDailyCap(raw: string | undefined, fallback = 1000): number {
  if (raw === undefined) return fallback;
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 100_000) {
    return 0;
  }
  return parsed;
}

export function readServerEnv(_locals?: App.Locals): AppServerEnv {
  const runtimeEnv: Record<string, unknown> = workerEnv;
  const isProd = import.meta.env.PROD;
  const nodeEnv =
    !isProd && typeof process !== "undefined" ? (process.env as Record<string, unknown>) : {};
  const pick = (key: string): string | undefined =>
    readString(runtimeEnv, key) ?? readString(nodeEnv, key);
  const pickOr = (key: string, fallback: string): string => pick(key) ?? fallback;

  return {
    DB: runtimeEnv.DB as D1DatabaseLike | undefined,
    AI: readWorkersAiBinding(runtimeEnv),
    WORKERS_AI_MODEL: pickOr("WORKERS_AI_MODEL", DEFAULT_WORKERS_AI_MODEL),
    SITE_URL: pickOr("SITE_URL", "https://mauc.ai"),
    GEMINI_API_KEY: pick("GEMINI_API_KEY"),
    GEMINI_MODEL: pickOr("GEMINI_MODEL", "gemini-2.5-flash"),
    OLLAMA_BASE_URL: isProd ? undefined : pick("OLLAMA_BASE_URL"),
    OLLAMA_MODEL: isProd ? undefined : pickOr("OLLAMA_MODEL", "gemma3:4b"),
    ADMIN_PASSWORD_HASH: pick("ADMIN_PASSWORD_HASH"),
    ADMIN_SESSION_SECRET: pick("ADMIN_SESSION_SECRET"),
    ADMIN_SESSION_VERSION: pickOr("ADMIN_SESSION_VERSION", "1"),
    CF_ACCESS_TEAM_DOMAIN: pick("CF_ACCESS_TEAM_DOMAIN"),
    CF_ACCESS_AUD: pick("CF_ACCESS_AUD"),
    RATE_LIMIT_SECRET: pick("RATE_LIMIT_SECRET") ?? (isProd ? undefined : "mauc-ai-daily-pepper"),
    DAILY_LLM_CALL_CAP: pick("DAILY_LLM_CALL_CAP"),
  };
}

export function buildProviderConfigs(env: AppServerEnv): {
  readonly workersAi?: WorkersAiConfig;
  readonly gemini?: GeminiConfig;
  readonly ollama?: OllamaConfig;
} {
  return {
    ...(env.AI
      ? { workersAi: { binding: env.AI, model: env.WORKERS_AI_MODEL ?? DEFAULT_WORKERS_AI_MODEL } }
      : {}),
    ...(env.GEMINI_API_KEY
      ? { gemini: { apiKey: env.GEMINI_API_KEY, model: env.GEMINI_MODEL ?? "gemini-2.5-flash" } }
      : {}),
    ...(!import.meta.env.PROD && env.OLLAMA_BASE_URL
      ? { ollama: { baseUrl: env.OLLAMA_BASE_URL, model: env.OLLAMA_MODEL ?? "gemma3:4b" } }
      : {}),
  };
}

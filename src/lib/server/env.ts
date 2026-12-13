import type { AdminAuthEnv } from "../auth/adminAuth";
import type { D1DatabaseLike } from "../db/d1Driver";
import type { GeminiConfig } from "../agent/gemini";
import type { OllamaConfig } from "../agent/ollama";

export interface AppServerEnv extends AdminAuthEnv {
  readonly DB?: D1DatabaseLike;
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

export function readServerEnv(locals: App.Locals | undefined): AppServerEnv {
  const runtimeEnv: Record<string, unknown> = locals?.runtime?.env ?? {};
  const metaEnv = import.meta.env as Record<string, unknown>;
  const nodeEnv = typeof process !== "undefined" ? (process.env as Record<string, unknown>) : {};
  const pick = (key: string): string | undefined =>
    readString(runtimeEnv, key) ?? readString(metaEnv, key) ?? readString(nodeEnv, key);

  return {
    DB: runtimeEnv.DB as D1DatabaseLike | undefined,
    SITE_URL: pick("SITE_URL") ?? "https://mauc.ai",
    GEMINI_API_KEY: pick("GEMINI_API_KEY"),
    GEMINI_MODEL: pick("GEMINI_MODEL") ?? "gemini-2.5-flash",
    OLLAMA_BASE_URL: pick("OLLAMA_BASE_URL"),
    OLLAMA_MODEL: pick("OLLAMA_MODEL") ?? "gemma3:4b",
    ADMIN_PASSWORD_HASH: pick("ADMIN_PASSWORD_HASH"),
    ADMIN_SESSION_SECRET: pick("ADMIN_SESSION_SECRET"),
    ADMIN_SESSION_VERSION: pick("ADMIN_SESSION_VERSION") ?? "1",
    CF_ACCESS_TEAM_DOMAIN: pick("CF_ACCESS_TEAM_DOMAIN"),
    CF_ACCESS_AUD: pick("CF_ACCESS_AUD"),
    RATE_LIMIT_SECRET: pick("RATE_LIMIT_SECRET") ?? "tmauc-lab-daily-pepper",
    DAILY_LLM_CALL_CAP: pick("DAILY_LLM_CALL_CAP") ?? "1000",
  };
}

export function buildProviderConfigs(env: AppServerEnv): {
  readonly gemini?: GeminiConfig;
  readonly ollama?: OllamaConfig;
} {
  return {
    ...(env.GEMINI_API_KEY
      ? { gemini: { apiKey: env.GEMINI_API_KEY, model: env.GEMINI_MODEL ?? "gemini-2.5-flash" } }
      : {}),
    ...(env.OLLAMA_BASE_URL
      ? { ollama: { baseUrl: env.OLLAMA_BASE_URL, model: env.OLLAMA_MODEL ?? "gemma3:4b" } }
      : {}),
  };
}

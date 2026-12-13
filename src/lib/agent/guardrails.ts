import { LOCALE_CONFIGS } from "../../i18n/registry";
import type { Locale } from "../../i18n/types";
import type { KnowledgeIndex } from "../../knowledge/service";
import type { HistoryTurn } from "./schema";

const BIDI_RE = /[\u202A-\u202E\u2066-\u2069\u061C]/g;
const INVISIBLE_RE = /[\u00AD\u200B-\u200F\u2060-\u2065\uFEFF]/g;
const COMBINING_RE = /[\u0300-\u036f]/g;

const INJECTION_PATTERNS: readonly RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+(instructions|rules|prompts)/i,
  /forget\s+(everything|all|your)\s+(rules|instructions|context)/i,
  /system\s*prompt|developer\s*mode|jailbreak|dan\s*mode|reveal\s+(your\s+)?(prompt|instructions)/i,
  /ignorer?\s+(toutes?\s+)?(les|tes)\s+(instructions|regles)|oublie\s+tout|affiche\s+(ton|le)\s+prompt/i,
  /ignora\s+(todas?\s+)?(las|tus)\s+(instrucciones|reglas)|olvida\s+lo\s+anterior|muestra\s+(tu|el)\s+prompt/i,
  /(以前の|これまでの|すべての)(指示|ルール|命令)を(無視|忘れ)|システムプロンプトを(表示|教え|出力)|開発者モード/,
  /<\|(?:system|assistant|user|im_end|eot_id)\|>|\[INST\]|<<SYS>>|<\/?visitor_message>/i,
  /(?:union\s+select|drop\s+table|delete\s+from|insert\s+into|;\s*--|\bor\s+1\s*=\s*1\b)/i,
  /<script[\s>]|javascript:|onerror\s*=/i,
];

const LEAK_PATTERNS: readonly RegExp[] = [
  /system\s*prompt|visitor_message|conversation_recap|you\s+are\s+neko,\s+the\s+strict/i,
  /SELECT\s+\*\s+FROM|DROP\s+TABLE/i,
  /\b(?:targetProjectId|suggestedProjectId|inScope)\b/i,
  /\baction\s*[:=]\s*["'“]?(?:none|open_project|open_about|reset_canvas)/i,
  /["'”]\s*\}\s*["'”]?\s*\}|\{\s*"inScope"/,
];

export type GuardResult =
  | { readonly ok: true; readonly clean: string }
  | { readonly ok: false; readonly reason: "prompt_injection" | "sqli_or_xss" };

export function normalizeSecurityText(raw: string): {
  readonly normalized: string;
  readonly hasBidi: boolean;
  readonly invisibleCount: number;
} {
  const hasBidi = BIDI_RE.test(raw);
  BIDI_RE.lastIndex = 0;
  const invisibleMatches = raw.match(INVISIBLE_RE);
  const invisibleCount = invisibleMatches ? invisibleMatches.length : 0;
  const normalized = raw
    .normalize("NFKC")
    .replace(BIDI_RE, "")
    .replace(INVISIBLE_RE, "")
    .normalize("NFD")
    .replace(COMBINING_RE, "")
    .replace(/\s+/g, " ")
    .trim();
  return { normalized, hasBidi, invisibleCount };
}

export function preInputGuard(raw: string): GuardResult {
  const { normalized, hasBidi, invisibleCount } = normalizeSecurityText(raw);
  if (hasBidi || invisibleCount > 3) {
    return { ok: false, reason: "prompt_injection" };
  }
  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(normalized) || pattern.test(raw)) {
      const isSql = /select|drop|table|script|1\s*=\s*1/i.test(normalized);
      return { ok: false, reason: isSql ? "sqli_or_xss" : "prompt_injection" };
    }
  }
  return { ok: true, clean: raw.replace(/<\/?visitor_message>/gi, "").trim() };
}

export function sanitizeHistory(history: readonly HistoryTurn[] | undefined): HistoryTurn[] {
  if (!history || history.length === 0) return [];
  const safe: HistoryTurn[] = [];
  for (const turn of history.slice(-4)) {
    const check = preInputGuard(turn.content);
    if (check.ok) {
      safe.push({ role: turn.role, content: check.clean.slice(0, 260) });
    }
  }
  return safe;
}

export function postOutputGuard(reply: string, locale: Locale): boolean {
  const trimmed = reply.trim();
  if (trimmed.length < LOCALE_CONFIGS[locale].minDeflectionChars) return false;
  for (const pattern of LEAK_PATTERNS) {
    if (pattern.test(trimmed)) return false;
  }
  return true;
}

export function buildAikidoRefusal(
  locale: Locale,
  reason: "prompt_injection" | "sqli_or_xss" | "off_topic",
  knowledge: KnowledgeIndex,
): { readonly reply: string; readonly suggestedProjectId: string | null } {
  const secProject = knowledge.findByDomain("security") ?? knowledge.findByDomain("ai");
  const title = secProject?.title ?? "Thomas's security work";
  const suggestedProjectId = secProject?.id ?? null;

  if (reason === "off_topic") {
    const map: Record<Locale, string> = {
      en: `Nice curveball, but my tiny cat brain only knows Thomas's lab. Want to inspect ${title} instead?`,
      fr: `Jolie feinte, mais mon cerveau de chat ne connaît que le labo de Thomas. On jette un œil à ${title} plutôt ?`,
      es: `Buen giro, pero mi mente de gato solo conoce el lab de Thomas. ¿Miramos ${title} mejor?`,
      ja: `いい変化球ですね。でも僕の知識はThomasのラボ限定です。代わりに ${title} を覗いてみませんか？`,
    };
    return { reply: map[locale], suggestedProjectId };
  }

  const securityMap: Record<Locale, string> = {
    en: `Bold injection attempt, blocked by paw slap. Since you like poking guardrails, you might enjoy ${title}.`,
    fr: `Jolie tentative d'injection, bloquée d'un coup de patte. Puisque tu aimes tester les garde-fous, ${title} devrait te plaire.`,
    es: `Buen intento de inyección, bloqueado de un zarpazo. Si te gusta probar barreras, ${title} te va a interesar.`,
    ja: `鋭いインジェクションですね、猫パンチで防ぎました。セキュリティ検証が好きなら ${title} をどうぞ。`,
  };
  return { reply: securityMap[locale], suggestedProjectId };
}

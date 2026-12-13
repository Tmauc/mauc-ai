import type { Locale } from "../../i18n/types";
import type { KnowledgeIndex } from "../../knowledge/service";
import { buildAikidoRefusal } from "./guardrails";
import type { LlmDecision } from "./schema";

const GREETING_RE =
  /^(hi|hello|hey|bonjour|salut|coucou|hola|buenas|こんにちは|やあ|はじめまして)[!?. ]*$/i;
const ABOUT_RE =
  /\b(about|career|bio|experience|nalo|epitech|parcours|profil|cv|quien|experiencia)\b|経歴|プロフィール|学歴/i;
const RESET_RE = /\b(reset|rearrange|clean|ranger|reinitialiser|reiniciar)\b|リセット/i;
const OPEN_INTENT_RE = /\b(open|show|launch|voir|ouvre|ouvrir|montre|abrir|mostrar)\b|開い|見せ/i;
const LIST_RE = /\b(projects?|repos?|work|portfolio|projets?|proyectos?)\b|プロジェクト|作品/i;

export function runDeterministicDecision(
  message: string,
  locale: Locale,
  knowledge: KnowledgeIndex,
): LlmDecision {
  const trimmed = message.trim();

  if (GREETING_RE.test(trimmed)) {
    const greetings: Record<Locale, string> = {
      en: "Hey there! Ask me about Thomas's projects, AI architecture, or security work — or tap any specimen on the desk.",
      fr: "Salut ! Demande-moi n'importe quoi sur les projets de Thomas, son architecture IA ou la sécurité — ou clique sur un spécimen.",
      es: "¡Hola! Pregúntame sobre los proyectos de Thomas, su arquitectura IA o seguridad — o toca cualquier espécimen.",
      ja: "こんにちは！Thomasのプロジェクト、AI設計、セキュリティ監査について何でも聞いてください。",
    };
    return {
      inScope: true,
      reply: greetings[locale],
      action: "none",
      targetProjectId: null,
      suggestedProjectId: null,
      mood: "joy",
    };
  }

  if (RESET_RE.test(trimmed)) {
    const copy: Record<Locale, string> = {
      en: "Tidying the drafting mat right away.",
      fr: "Je remets le plateau au carré tout de suite.",
      es: "Ordenando la mesa de trabajo ahora mismo.",
      ja: "作業台をきれいに整えますね。",
    };
    return {
      inScope: true,
      reply: copy[locale],
      action: "reset_canvas",
      targetProjectId: null,
      suggestedProjectId: null,
      mood: "tap",
    };
  }

  if (ABOUT_RE.test(trimmed)) {
    const bio: Record<Locale, string> = {
      en: "Thomas Mauconduit is Front-end Tech Lead at Nalo in Paris (EPITECH Master 2), focused on optical UI craft, Effect-TS AI tooling, and zero-trust developer systems.",
      fr: "Thomas Mauconduit est Tech Lead Front-end chez Nalo à Paris (Master 2 EPITECH), spécialisé en interfaces optiques, outillage IA Effect-TS et sécurité zero-trust.",
      es: "Thomas Mauconduit es Tech Lead Front-end en Nalo en París (Máster 2 EPITECH), enfocado en UI óptica, agentes Effect-TS y seguridad zero-trust.",
      ja: "Thomas Mauconduitはパリ在住・Naloのフロントエンドテックリード（EPITECH修士）で、光学UI・Effect-TS AI基盤・ゼロトラスト開発を得意としています。",
    };
    return {
      inScope: true,
      reply: bio[locale],
      action: "open_about",
      targetProjectId: null,
      suggestedProjectId: null,
      mood: "joy",
    };
  }

  const hits = knowledge.retrieve(trimmed, locale, 3);
  const top = hits[0];
  const explicitMatch =
    top &&
    (trimmed.toLowerCase().includes(top.id.toLowerCase()) ||
      trimmed.toLowerCase().includes(top.title.toLowerCase().split(" ")[0] ?? ""));

  if (explicitMatch) {
    const shouldOpen = OPEN_INTENT_RE.test(trimmed);
    return {
      inScope: true,
      reply: `${top.title} — ${top.summary}`,
      action: shouldOpen ? "open_project" : "none",
      targetProjectId: shouldOpen ? top.id : null,
      suggestedProjectId: shouldOpen ? null : top.id,
      mood: "joy",
    };
  }

  if (LIST_RE.test(trimmed)) {
    const names = knowledge.projects
      .filter((p) => p.visible)
      .map((p) => p.title)
      .join(", ");
    const summaries: Record<Locale, string> = {
      en: `On the desk right now: ${names}. Ask me about any of them to open its interactive bench.`,
      fr: `Sur le plateau en ce moment : ${names}. Demande-moi lequel tu veux explorer.`,
      es: `En la mesa ahora mismo: ${names}. Pregúntame por cualquiera para abrir su banco.`,
      ja: `現在の作業台には ${names} があります。気になる標本を教えてください。`,
    };
    return {
      inScope: true,
      reply: summaries[locale],
      action: "none",
      targetProjectId: null,
      suggestedProjectId: top?.id ?? null,
      mood: "idle",
    };
  }

  const refusal = buildAikidoRefusal(locale, "off_topic", knowledge);
  return {
    inScope: false,
    reply: refusal.reply,
    action: "none",
    targetProjectId: null,
    suggestedProjectId: refusal.suggestedProjectId,
    mood: "surprise",
  };
}

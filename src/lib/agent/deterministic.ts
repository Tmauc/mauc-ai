import type { Locale } from "../../i18n/types";
import type { KnowledgeIndex } from "../../knowledge/service";
import { buildAikidoRefusal } from "./guardrails";
import type { LlmDecision } from "./schema";

export const GREETING_RE =
  /^(yo+|hi+|hello+|hey+|sup|what'?s\s*up|bonjour|salut|coucou|wesh|slt|cc|ca\s*va|ça\s*va|hola|buenas|こんにちは|やあ|はじめまして)[!?. ]*$/i;
const ABOUT_RE =
  /\b(about|career|bio|experience|education|stud(?:y|ies|ied)|school|degree|nalo|epitech|parcours|profil|etudes?|études?|ecole|école|dipl[oô]me|master|cv|quien|experiencia|estudios)\b|経歴|プロフィール|学歴/i;
const RESET_RE = /\b(reset|rearrange|clean|ranger|reinitialiser|reiniciar)\b|リセット/i;
const OPEN_INTENT_RE = /\b(open|show|launch|voir|ouvre|ouvrir|montre|abrir|mostrar)\b|開い|見せ/i;
const LIST_RE = /\b(projects?|repos?|work|portfolio|projets?|proyectos?)\b|プロジェクト|作品/i;

export function inferSuggestedProjectId(
  reply: string,
  message: string,
  inScope: boolean,
  locale: Locale,
  knowledge: KnowledgeIndex,
): string | null {
  const lower = reply.toLowerCase();
  for (const project of knowledge.projects) {
    if (!project.visible) continue;
    const titleLower = project.title.toLowerCase();
    const keywords = titleLower.split(/[^a-z0-9]+/).filter((w) => w.length >= 4);
    if (
      lower.includes(titleLower) ||
      lower.includes(project.id.toLowerCase()) ||
      keywords.some((w) => lower.includes(w))
    ) {
      return project.id;
    }
  }
  if (!inScope) {
    return knowledge.retrieve(message, locale, 1)[0]?.id ?? null;
  }
  return null;
}

export function runDeterministicDecision(
  message: string,
  locale: Locale,
  knowledge: KnowledgeIndex,
): LlmDecision {
  const trimmed = message.trim();

  if (GREETING_RE.test(trimmed)) {
    const greetings: Record<Locale, string> = {
      en: "Yo! Just napping on the grid. Ask me anything about Thomas or his projects.",
      fr: "Yo ! Je faisais une micro-sieste sur la grille. Tu veux explorer quoi dans le labo ?",
      es: "¡Buenas! Estaba descansando en la mesa. ¿Qué te apetece explorar del lab?",
      ja: "やあ！作業台でひなたぼっこしてました。気になるプロジェクトがあれば何でも聞いてね。",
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
      reply: `${top.title}: ${top.summary}`,
      action: shouldOpen ? "open_project" : "none",
      targetProjectId: shouldOpen ? top.id : null,
      suggestedProjectId: shouldOpen ? null : top.id,
      mood: "joy",
    };
  }

  if (ABOUT_RE.test(trimmed)) {
    const bio: Record<Locale, string> = {
      en: "Thomas Mauconduit is Front-end Tech Lead at Nalo in Paris (EPITECH Master 2), focused on optical UI craft, Effect-TS AI tooling, and zero-trust developer systems. He is open to freelance missions: contact@mauc.ai.",
      fr: "Thomas Mauconduit est Tech Lead Front-end chez Nalo à Paris (Master 2 EPITECH), spécialisé en interfaces optiques, outillage IA Effect-TS et sécurité zero-trust. Il est ouvert aux missions freelance : contact@mauc.ai.",
      es: "Thomas Mauconduit es Tech Lead Front-end en Nalo en París (Máster 2 EPITECH), enfocado en UI óptica, agentes Effect-TS y seguridad zero-trust. Está abierto a proyectos freelance: contact@mauc.ai.",
      ja: "Thomas Mauconduitはパリ在住・Naloのフロントエンドテックリード（EPITECH修士）で、光学UI・Effect-TS AI基盤・ゼロトラスト開発を得意としています。フリーランス案件も受け付けています：contact@mauc.ai。",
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

  if (LIST_RE.test(trimmed)) {
    const names = knowledge.projects
      .filter((p) => p.visible)
      .map((p) => p.title)
      .join(", ");
    const summaries: Record<Locale, string> = {
      en: `On the desk right now: ${names}. Ask me about any of them to open its interactive bench.`,
      fr: `Sur le plateau en ce moment : ${names}. Demande-moi lequel tu veux explorer.`,
      es: `En la mesa ahora mismo: ${names}. Pregúntame por cualquiera para abrir su banco.`,
      ja: `現在の作業台には ${names} があります。気になるプロジェクトを教えてください。`,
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

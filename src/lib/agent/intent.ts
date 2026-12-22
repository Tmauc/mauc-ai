import type { Locale } from "../../i18n/types";

const PROFILE_QUERY_RE =
  /\b(disponible|dispo|available|availability|hiring|hire|freelance|mission|recrut\w*|job|work(?:ing)?|travaille\w*|poste|emploi|employe[ed]?|career|carri[eè]re|bio|about|experience|exp[eé]rience|education|stud(?:y|ies|ied)|etudes?|[eé]tudes?|[eé]cole|school|epitech|nalo|parcours|profil|cv|contact|qui\s+es[t]?|who\s+is|quien\s+es|trabaja)\b|経歴|プロフィール|学歴|仕事|稼働/i;

const PROJECT_TOPIC_RE =
  /\b(projects?|projets?|proyectos?|repos?|tools?|outils?|herramientas?|prismo|ccx|niwa|sonar|waypoint|weddi|shipyard|qui\s+dit\s+quoi|packguard|security|s[eé]curit[eé]|seguridad|ai|ia|effect)\b|プロジェクト|ツール|セキュリティ|AI/i;

export function isProfileQuery(text: string): boolean {
  return PROFILE_QUERY_RE.test(text) && !PROJECT_TOPIC_RE.test(text);
}

/** Words spelled the same in several languages ("disponible") must stay out of these lists. */
export function detectMessageLocale(text: string, fallback: Locale): Locale {
  if (/[\u3040-\u30ff\u4e00-\u9faf]/.test(text)) return "ja";
  if (/[¿¡ñ]/i.test(text)) return "es";
  if (
    /\b(hola|quien|proyectos?|trabaja|estudios|donde|sobre)\b/i.test(text) &&
    !/\b(est|fait|travaille|actuellement|parle|chez|études?)\b/i.test(text)
  ) {
    return "es";
  }
  if (
    /[éèêëàâçùûôîïœ]|\b(salut|bonjour|qui|est|fait|fais|travaille\w*|actuellement|dispo|pour|une|etudes?|parle|moi|chez|poste|emploi|projets?|securite)\b/i.test(
      text,
    )
  ) {
    return "fr";
  }
  if (
    /\b(who|what|where|does|is|are|working|available|studies|projects?|tell|about)\b/i.test(text)
  ) {
    return "en";
  }
  return fallback;
}

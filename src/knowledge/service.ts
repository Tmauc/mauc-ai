import profileRaw from "./profile.md?raw";
import type { Locale } from "../i18n/types";
import { isProfileQuery } from "../lib/agent/intent";
import type { ProjectItem } from "../lib/db/projectsRepo";

export interface KnowledgeProject {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly domain: string;
  readonly tagline: string;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly highlights: readonly string[];
  readonly githubUrl: string;
  readonly liveUrl: string | null;
  readonly visible: boolean;
}

export interface KnowledgeIndex {
  readonly profileSummary: string;
  readonly projects: readonly KnowledgeProject[];
  readonly isValidProjectId: (id: string | undefined | null) => boolean;
  readonly getProject: (id: string) => KnowledgeProject | undefined;
  readonly findByDomain: (domain: string) => KnowledgeProject | undefined;
  readonly retrieve: (query: string, locale: Locale, limit?: number) => readonly KnowledgeProject[];
  readonly buildContextBlock: (query: string, locale: Locale, activeProjectId?: string) => string;
}

const COMBINING_MARKS_RE = /[\u0300-\u036f]/g;

export function tokenizeMultilingual(text: string, locale: Locale): string[] {
  const cleaned = text.normalize("NFKC").toLowerCase();
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(locale, { granularity: "word" });
    const tokens: string[] = [];
    for (const seg of segmenter.segment(cleaned)) {
      if (!seg.isWordLike) continue;
      const norm = seg.segment.normalize("NFD").replace(COMBINING_MARKS_RE, "");
      if (norm.length >= 2 || /[\u3040-\u30ff\u4e00-\u9faf]/.test(norm)) {
        tokens.push(norm);
      }
    }
    return tokens;
  }
  return cleaned
    .normalize("NFD")
    .replace(COMBINING_MARKS_RE, "")
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2);
}

function scoreProject(
  project: KnowledgeProject,
  tokens: readonly string[],
  locale: Locale,
): number {
  const haystack = [
    project.id,
    project.title,
    project.category,
    project.domain,
    project.tagline,
    project.summary,
    ...project.stack,
    ...project.highlights,
  ].join(" ");
  const docTokens = new Set(tokenizeMultilingual(haystack, locale));
  const loweredTitle = project.title.toLowerCase();
  let score = 0;
  for (const tok of tokens) {
    if (project.id.toLowerCase() === tok || loweredTitle.includes(tok)) {
      score += 5;
    } else if (docTokens.has(tok)) {
      score += 2;
    }
  }
  return score;
}

export function createKnowledgeIndex(projects: readonly ProjectItem[]): KnowledgeIndex {
  const mapped: KnowledgeProject[] = projects.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    domain: p.domain,
    tagline: p.tagline,
    summary: p.summary,
    stack: p.stack,
    highlights: p.highlights,
    githubUrl: p.githubUrl,
    liveUrl: p.liveUrl,
    visible: p.visible,
  }));

  const byId = new Map(mapped.map((p) => [p.id, p]));

  const findByDomain = (domain: string): KnowledgeProject | undefined =>
    mapped.find((p) => p.domain === domain && p.visible) ?? mapped.find((p) => p.domain === domain);

  const retrieve = (query: string, locale: Locale, limit = 4): readonly KnowledgeProject[] => {
    const tokens = tokenizeMultilingual(query, locale);
    if (tokens.length === 0) return mapped.filter((p) => p.visible).slice(0, limit);
    const ranked = mapped
      .map((project) => ({ project, score: scoreProject(project, tokens, locale) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score);
    if (ranked.length === 0) return mapped.filter((p) => p.visible).slice(0, limit);
    return ranked.slice(0, limit).map((r) => r.project);
  };

  return {
    profileSummary: profileRaw.trim(),
    projects: mapped,
    isValidProjectId: (id) => typeof id === "string" && byId.has(id),
    getProject: (id) => byId.get(id),
    findByDomain,
    retrieve,
    buildContextBlock: (query, locale, activeProjectId) => {
      const profileOnly = isProfileQuery(query);
      const relevant = profileOnly ? [] : retrieve(query, locale, 6);
      const active = activeProjectId ? byId.get(activeProjectId) : undefined;
      const lines = ["PROFILE (SOURCE OF TRUTH, NEVER CONTRADICT OR INVENT):", profileRaw.trim()];
      if (relevant.length > 0) {
        lines.push(
          "",
          "AVAILABLE PROJECTS (only reference IDs from this list):",
          ...relevant.map(
            (p) =>
              `- id="${p.id}" | title="${p.title}" | domain=${p.domain} | category=${p.category} | stack=[${p.stack.join(", ")}] | summary="${p.summary}"`,
          ),
        );
      }
      if (active) {
        lines.push("", `CURRENTLY OPEN BENCH: id="${active.id}" (${active.title})`);
      }
      return lines.join("\n");
    },
  };
}

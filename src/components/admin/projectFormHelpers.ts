import type { Locale } from "../../i18n/types";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import type { BenchKind } from "../../lib/db/seedData";

export interface ProjectDraft {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly domain: string;
  readonly year: string;
  readonly benchKind: BenchKind;
  readonly accent: string;
  readonly githubUrl: string;
  readonly liveUrl: string;
  readonly stack: string;
  readonly tagline: string;
  readonly summary: string;
  readonly highlights: string;
  readonly sortOrder: number;
  readonly visible: boolean;
}

export const EMPTY_PROJECT_DRAFT: ProjectDraft = {
  id: "",
  title: "",
  category: "AI Tooling",
  domain: "ai",
  year: "2026",
  benchKind: "none",
  accent: "#111110",
  githubUrl: "https://github.com/Tmauc/",
  liveUrl: "",
  stack: "TypeScript, Effect-TS",
  tagline: "",
  summary: "",
  highlights: "",
  sortOrder: 10,
  visible: true,
};

export function projectToDraft(p: ProjectItem): ProjectDraft {
  return {
    id: p.id,
    title: p.title,
    category: p.category,
    domain: p.domain,
    year: p.year,
    benchKind: p.benchKind,
    accent: p.accent,
    githubUrl: p.githubUrl,
    liveUrl: p.liveUrl ?? "",
    stack: p.stack.join(", "),
    tagline: p.tagline,
    summary: p.summary,
    highlights: p.highlights.join("\n"),
    sortOrder: p.sortOrder,
    visible: p.visible,
  };
}

export function draftToPayload(draft: ProjectDraft, locale: Locale): Record<string, unknown> {
  return {
    ...draft,
    locale,
    liveUrl: draft.liveUrl.trim() || null,
    stack: draft.stack
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    highlights: draft.highlights
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
  };
}

import type { Locale } from "../../i18n/types";
import type { SqlRow } from "./driver";
import type { BenchKind } from "./seedData";

export interface ProjectItem {
  readonly id: string;
  readonly category: string;
  readonly domain: string;
  readonly year: string;
  readonly benchKind: BenchKind;
  readonly accent: string;
  readonly githubUrl: string;
  readonly liveUrl: string | null;
  readonly stack: readonly string[];
  readonly sortOrder: number;
  readonly visible: boolean;
  readonly title: string;
  readonly tagline: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly updatedAt: string;
}

export interface UpsertProjectInput {
  readonly id: string;
  readonly category: string;
  readonly domain: string;
  readonly year: string;
  readonly benchKind: BenchKind;
  readonly accent: string;
  readonly githubUrl: string;
  readonly liveUrl: string | null;
  readonly stack: readonly string[];
  readonly sortOrder: number;
  readonly visible: boolean;
  readonly locale: Locale;
  readonly title: string;
  readonly tagline: string;
  readonly summary: string;
  readonly highlights: readonly string[];
}

function str(val: unknown, fallback = ""): string {
  return typeof val === "string" && val.length > 0 ? val : fallback;
}

function parseArray(raw: unknown): string[] {
  if (typeof raw !== "string") return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function mapProjectRow(row: SqlRow): ProjectItem {
  const id = str(row.id);
  return {
    id,
    category: str(row.category),
    domain: str(row.domain, "ui"),
    year: str(row.year, "2026"),
    benchKind: str(row.bench_kind, "none") as BenchKind,
    accent: str(row.accent, "#111110"),
    githubUrl: str(row.github_url),
    liveUrl: typeof row.live_url === "string" && row.live_url.length > 0 ? row.live_url : null,
    stack: parseArray(row.stack_json),
    sortOrder: Number(row.sort_order ?? 0),
    visible: Number(row.visible ?? 1) === 1,
    title: str(row.title, str(row.en_title, id)),
    tagline: str(row.tagline, str(row.en_tagline)),
    summary: str(row.summary, str(row.en_summary)),
    highlights: parseArray(row.highlights_json ?? row.en_highlights_json),
    updatedAt: str(row.updated_at),
  };
}

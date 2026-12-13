import type { Locale } from "../../i18n/types";
import seedJson from "./seed-projects.json";

export type BenchKind =
  "prismo" | "ccx" | "niwa" | "waypoint" | "weddi" | "qui-dit-quoi" | "packguard" | "none";

export interface SeedTranslation {
  readonly title: string;
  readonly tagline: string;
  readonly summary: string;
  readonly highlights: readonly string[];
}

export interface SeedProject {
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
  readonly translations: Record<Locale, SeedTranslation>;
}

const VALID_BENCHES = new Set<string>([
  "prismo",
  "ccx",
  "niwa",
  "waypoint",
  "weddi",
  "qui-dit-quoi",
  "packguard",
  "none",
]);

function toBenchKind(value: string): BenchKind {
  return VALID_BENCHES.has(value) ? (value as BenchKind) : "none";
}

export const SEED_PROJECTS: readonly SeedProject[] = seedJson.map((item) => ({
  ...item,
  benchKind: toBenchKind(item.benchKind),
}));

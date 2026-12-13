export interface CcxRoute {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  readonly format: string;
}

export interface CcxLayer {
  readonly id: string;
  readonly label: string;
  readonly tokens: number;
  readonly essential: boolean;
  readonly color: string;
  readonly snippet: string;
}

export const CCX_ROUTES: readonly CcxRoute[] = [
  { id: "claude-codex", from: "claude", to: "codex", format: "handoff.md" },
  { id: "codex-agy", from: "codex", to: "agy", format: "context.xml" },
  { id: "agy-claude", from: "agy", to: "claude", format: "brief.json" },
];

export const CCX_LAYERS: readonly CcxLayer[] = [
  {
    id: "decisions",
    label: "Decisions & spec",
    tokens: 2_840,
    essential: true,
    color: "#ffe14d",
    snippet: "goal: ship Riso plate palette (WCAG >= 4.5:1)",
  },
  {
    id: "diffs",
    label: "Git diff hunks",
    tokens: 3_580,
    essential: true,
    color: "#00a95c",
    snippet: "files: 4 modified · 0 lint errors · 17 tests",
  },
  {
    id: "reads",
    label: "Raw file reads",
    tokens: 13_900,
    essential: false,
    color: "#5e7ce2",
    snippet: "raw: 14 full file dumps (prunable)",
  },
  {
    id: "tools",
    label: "Tool stdout logs",
    tokens: 22_480,
    essential: false,
    color: "#ff6b35",
    snippet: "raw: 18 verbose shell traces (prunable)",
  },
];

export const TOTAL_RAW_TOKENS = CCX_LAYERS.reduce((sum, layer) => sum + layer.tokens, 0);

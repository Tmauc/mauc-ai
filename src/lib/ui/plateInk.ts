import type { ProjectItem } from "../db/projectsRepo";

export type BenchKind = ProjectItem["benchKind"];

const INK_DARK = "#111110";
const INK_LIGHT = "#ffffff";
const WEDDI_BURGUNDY = "#6b2d3e";
const CCX_YELLOW = "#ffe14d";

function hexToChannel(hex: string, start: number): number {
  const n = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
  return n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return 1;
  const r = hexToChannel(clean, 0);
  const g = hexToChannel(clean, 2);
  const b = hexToChannel(clean, 4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA: string, hexB: string): number {
  const a = relativeLuminance(hexA);
  const b = relativeLuminance(hexB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export interface PlateTheme {
  readonly plate: string;
  readonly ink: string;
  readonly paperInk: string;
  readonly shadow: string;
  readonly badge: string;
}

const PAPER_INK_OVERRIDES: Readonly<Record<string, string>> = {
  "#ff6b35": "#b8401a",
  "#00a95c": "#0b7a4b",
  "#2e4fa8": "#2e4fa8",
  "#b7cdb9": "#1f4c3f",
  "#6b2d3e": WEDDI_BURGUNDY,
  "#6c3bff": "#6c3bff",
  "#1a1a18": INK_DARK,
};

const BENCH_STATUS: Readonly<Record<BenchKind, string>> = {
  prismo: "npm",
  ccx: "CLI",
  niwa: "live",
  waypoint: "beta",
  weddi: "live",
  "qui-dit-quoi": "live",
  packguard: "gate",
  none: "lab",
};

export function resolvePlateTheme(accent: string, kind: BenchKind): PlateTheme {
  const plate = accent.trim().toLowerCase() || "#e5e5e0";
  if (kind === "weddi" || plate === "#6b2d3e") {
    return {
      plate: "#6b2d3e",
      ink: "#f4ede4",
      paperInk: WEDDI_BURGUNDY,
      shadow: INK_DARK,
      badge: BENCH_STATUS[kind],
    };
  }
  if (kind === "ccx" && relativeLuminance(plate) < 0.08) {
    return {
      plate,
      ink: CCX_YELLOW,
      paperInk: INK_DARK,
      shadow: INK_DARK,
      badge: BENCH_STATUS[kind],
    };
  }
  const darkRatio = contrastRatio(plate, INK_DARK);
  const lightRatio = contrastRatio(plate, INK_LIGHT);
  const ink = darkRatio >= lightRatio ? INK_DARK : INK_LIGHT;
  const paperInk =
    PAPER_INK_OVERRIDES[plate] ?? (contrastRatio(plate, "#f8f8f6") >= 4.5 ? plate : INK_DARK);
  return { plate, ink, paperInk, shadow: INK_DARK, badge: BENCH_STATUS[kind] };
}

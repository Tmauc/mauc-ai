export interface CareerStop {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly period: string;
  readonly city: string;
  readonly color: string;
  readonly summaryKey: string;
  readonly stack: readonly string[];
}

export interface CraftDomain {
  readonly id: string;
  readonly label: string;
  readonly color: string;
  readonly ink: string;
  readonly tools: readonly string[];
  readonly note: string;
}

export const CAREER_STOPS: readonly CareerStop[] = [
  {
    id: "nalo",
    company: "Nalo",
    role: "Front-end Tech Lead",
    period: "2024 - Now",
    city: "Paris",
    color: "#ff6b35",
    summaryKey: "about.exp.nalo",
    stack: ["React", "TypeScript", "Design System", "Architecture"],
  },
  {
    id: "maskott",
    company: "Maskott",
    role: "Front-end Engineer",
    period: "2021 - 2023",
    city: "Lyon",
    color: "#2e4fa8",
    summaryKey: "about.exp.maskott",
    stack: ["React", "Tactileo", "Modular UI", "Canvas"],
  },
  {
    id: "geneva",
    company: "Ibani / Mt Pelerin & New Access",
    role: "Fintech Front-end",
    period: "2018 - 2020",
    city: "Geneva",
    color: "#00a95c",
    summaryKey: "about.exp.geneva",
    stack: ["Fintech", "Banking UI", "TypeScript", "Web Apps"],
  },
  {
    id: "epitech",
    company: "EPITECH Lyon",
    role: "Master 2 Software Engineering",
    period: "2017 - 2022",
    city: "Lyon",
    color: "#6c3bff",
    summaryKey: "about.education",
    stack: ["Systems", "Algorithms", "Web", "Architecture"],
  },
];

export const CRAFT_DOMAINS: readonly CraftDomain[] = [
  {
    id: "frontend",
    label: "Front-end",
    color: "#ff6b35",
    ink: "#111110",
    tools: ["React 19", "Astro 5", "Next.js", "TypeScript strict", "Tailwind v4", "CSS Houdini"],
    note: "Design systems, motion physics, tactile UI, and fast SSR without runtime bloat.",
  },
  {
    id: "ai",
    label: "AI Systems",
    color: "#2e4fa8",
    ink: "#ffffff",
    tools: ["Effect-TS", "Ollama", "Gemini API", "MCP", "Browser Whisper", "Multi-Agent CLI"],
    note: "Schema-checked agent pipelines, prompt-injection guardrails, and local-first models.",
  },
  {
    id: "quality",
    label: "Quality & Sec",
    color: "#00a95c",
    ink: "#111110",
    tools: ["Niwa K001-K012", "Playwright", "axe WCAG 2.2", "Zero-Mock Vitest", "ESLint 9", "D1"],
    note: "Real tests against SQLite and HTTP servers, strict supply-chain checks, cookieless analytics.",
  },
];

export const STUDIO_SWATCHES = [
  { label: "UI", color: "#ff6b35", ink: "#111110" },
  { label: "AI", color: "#ffe14d", ink: "#111110" },
  { label: "SEC", color: "#00a95c", ink: "#111110" },
  { label: "WEB", color: "#6c3bff", ink: "#ffffff" },
] as const;

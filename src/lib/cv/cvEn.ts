import type { CvContent } from "./cvTypes";

export const CV_EN: CvContent = {
  location: "Paris, France",
  rolePrimary: "Front-end Tech Lead",
  roleSecondary: "AI Systems Engineer",
  summary:
    "Front-end Tech Lead (7+ years) across fintech, edtech, and developer tooling. EPITECH Master 2 graduate focused on strict React / TypeScript architecture, design systems, web performance, and auditable AI systems.",
  headings: {
    experience: "Experience",
    products: "Live Products & SaaS",
    openSource: "Open Source & GitHub",
    skills: "Technical Skills",
    education: "Education & Languages",
  },
  experiences: [
    {
      role: "Front-end Tech Lead",
      company: "Nalo (Wealth-Tech)",
      period: "2024 - Present",
      location: "Paris",
      bullets: [
        "Promoted to Front-end Tech Lead in Jan 2026: web architecture, code reviews, and React / TypeScript standards.",
        "Driving the internal Design System with Product and Design, CI quality, and front-end mentorship.",
      ],
    },
    {
      role: "Front-end Engineer / Lead Dev",
      company: "Maskott (EdTech · Tactileo)",
      period: "2021 - 2023",
      location: "Lyon",
      bullets: [
        "Rebuilt the Tactileo interactive exercise player in React for dozens of exercise formats and client-side grading.",
        "Designed modular UI architecture and led front-end delivery across the player roadmap.",
      ],
    },
    {
      role: "Front-end Developer",
      company: "Ibani / Mt Pelerin (Fintech)",
      period: "2019 - 2020",
      location: "Geneva",
      bullets: [
        "Improved the web administration back-office (Vue.js) and shipped mobile app updates (React Native).",
      ],
    },
    {
      role: "Front-end & Tooling Developer",
      company: "New Access (Banking Software)",
      period: "2018",
      location: "Geneva",
      bullets: [
        "Built a Force Layout project graph viewer (Angular, D3.js) and automated log analyzer (C, JS).",
      ],
    },
  ],
  products: [
    {
      name: "Weddi",
      urlLabel: "weddi.events",
      href: "https://weddi.events",
      stack: "Next.js 16 · Turso · Stripe",
      description: "Multi-tenant wedding SaaS platform powered by Shipyard with editorial themes.",
    },
    {
      name: "Qui dit quoi",
      urlLabel: "quiditquoi.fr",
      href: "https://quiditquoi.fr",
      stack: "Next.js · TypeScript · WCAG 2.2",
      description: "Neutral French 2027 election comparator with primary sources and WCAG 2.2 AA.",
    },
    {
      name: "mauc.ai",
      urlLabel: "mauc.ai",
      href: "https://mauc.ai",
      stack: "Astro 5 · Workers AI · D1",
      description:
        "4-locale SSR lab with edge AI guide, browser Whisper voice, and zero-mock tests.",
    },
  ],
  openSource: [
    {
      name: "Prismo",
      urlLabel: "github.com/Tmauc/prismo",
      href: "https://github.com/Tmauc/prismo",
      stack: "React 19 · CSS 60fps · npm",
      description: "Zero-WebGL holographic foil card engine for React (10+ rarities) on npm.",
    },
    {
      name: "Shipyard",
      urlLabel: "github.com/Tmauc/shipyard",
      href: "https://github.com/Tmauc/shipyard",
      stack: "Next.js 16 · Multi-tenant",
      description: "Auto-provisioned multi-tenant SaaS core powering Weddi from one codebase.",
    },
    {
      name: "Sonar, ccx & Niwa",
      urlLabel: "github.com/Tmauc/sonar",
      href: "https://github.com/Tmauc/sonar",
      stack: "TypeScript · Bun · MCP",
      description:
        "AI dev suite: Claude Code control plane, MCP cockpit, and agent security audit.",
    },
  ],
  skills: [
    {
      category: "Front-end & UI",
      items:
        "Strict TypeScript, React 19, Next.js 16, Astro 5, Tailwind v4, Design Systems, WCAG 2.2",
    },
    {
      category: "AI & Dev Tooling",
      items: "Cloudflare Workers AI, MCP, Claude Code / Codex, Effect-TS, Ollama, Local Whisper",
    },
    {
      category: "Quality & Security",
      items: "Playwright, Vitest (zero-mock), ESLint 9, Niwa Audit, CSP / HSTS, GitHub Actions",
    },
    {
      category: "Platform & Data",
      items: "Cloudflare Workers & D1, Turso / Drizzle, PostgreSQL, Stripe, Node.js / Bun, Docker",
    },
  ],
  education: {
    degree: "Master 2 in Software Engineering",
    school: "EPITECH Lyon",
    period: "2017 - 2022",
    languages: "French (Native) · English (Professional)",
  },
};

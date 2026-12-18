import type { CvContent } from "./cvTypes";

export const CV_FR: CvContent = {
  location: "Paris, France",
  rolePrimary: "Tech Lead Front-end",
  roleSecondary: "Ingénieur Systèmes IA",
  summary:
    "Tech Lead Front-end (7+ ans) en fintech, edtech et outillage développeur. Diplômé EPITECH (Master 2), spécialisé en architecture React / TypeScript strict, design systems, performance web et systèmes d'agents IA.",
  headings: {
    experience: "Expériences professionnelles",
    products: "SaaS & Produits en production",
    openSource: "Open Source & GitHub",
    skills: "Compétences clés",
    education: "Formation & Langues",
  },
  experiences: [
    {
      role: "Tech Lead Front-end",
      company: "Nalo (Wealth-Tech)",
      period: "2024 - Présent",
      location: "Paris",
      bullets: [
        "Promu Tech Lead Front-end en janv. 2026 : architecture web, revues techniques et standards React / TypeScript.",
        "Gouvernance du Design System interne avec Produit et Design, fiabilisation CI et mentorat front-end.",
      ],
    },
    {
      role: "Ingénieur Front-end / Lead Dev",
      company: "Maskott (EdTech · Tactileo)",
      period: "2021 - 2023",
      location: "Lyon",
      bullets: [
        "Refonte complète du lecteur d'exercices interactifs Tactileo en React (rendu et correction de dizaines de formats).",
        "Architecture modulaire des composants riches et pilotage technique de la roadmap front-end.",
      ],
    },
    {
      role: "Développeur Front-end",
      company: "Ibani / Mt Pelerin (Fintech)",
      period: "2019 - 2020",
      location: "Genève",
      bullets: [
        "Évolution du back-office web (Vue.js) et mises à jour de l'application mobile (React Native).",
      ],
    },
    {
      role: "Développeur Front-end & Outils",
      company: "New Access (Logiciels Bancaires)",
      period: "2018",
      location: "Genève",
      bullets: [
        "Visualisation de graphes de projets (Angular, D3.js) et analyseur automatisé de logs applicatifs (C, JS).",
      ],
    },
  ],
  products: [
    {
      name: "Weddi",
      urlLabel: "weddi.events",
      href: "https://weddi.events",
      stack: "Next.js 16 · Turso · Stripe",
      description: "SaaS de sites de mariage multi-tenant sur Shipyard avec thèmes éditoriaux.",
    },
    {
      name: "Qui dit quoi",
      urlLabel: "quiditquoi.fr",
      href: "https://quiditquoi.fr",
      stack: "Next.js · TypeScript · WCAG 2.2",
      description:
        "Comparateur neutre présidentielle 2027 à sources primaires et audit WCAG 2.2 AA.",
    },
    {
      name: "mauc.ai",
      urlLabel: "mauc.ai",
      href: "https://mauc.ai",
      stack: "Astro 5 · Workers AI · D1",
      description: "Labo SSR 4 langues avec guide IA edge, Whisper navigateur et tests sans mock.",
    },
  ],
  openSource: [
    {
      name: "Prismo",
      urlLabel: "github.com/Tmauc/prismo",
      href: "https://github.com/Tmauc/prismo",
      stack: "React 19 · CSS 60fps · npm",
      description: "Effets holographiques React sans WebGL (10+ raretés) publiés sur npm.",
    },
    {
      name: "Shipyard",
      urlLabel: "github.com/Tmauc/shipyard",
      href: "https://github.com/Tmauc/shipyard",
      stack: "Next.js 16 · Multi-tenant",
      description: "Socle SaaS multi-tenant auto-provisionné qui propulse Weddi.",
    },
    {
      name: "Sonar, ccx & Niwa",
      urlLabel: "github.com/Tmauc/sonar",
      href: "https://github.com/Tmauc/sonar",
      stack: "TypeScript · Bun · MCP",
      description: "Outils IA : control plane Claude Code, cockpit MCP et audit sécurité agents.",
    },
  ],
  skills: [
    {
      category: "Front-end & UI",
      items:
        "TypeScript strict, React 19, Next.js 16, Astro 5, Tailwind v4, Design Systems, WCAG 2.2",
    },
    {
      category: "IA & Outillage Dev",
      items: "Cloudflare Workers AI, MCP, Claude Code / Codex, Effect-TS, Ollama, Whisper local",
    },
    {
      category: "Qualité & Sécurité",
      items: "Playwright, Vitest (zero-mock), ESLint 9, Audit Niwa, CSP / HSTS, GitHub Actions",
    },
    {
      category: "Plateforme & Data",
      items: "Cloudflare Workers & D1, Turso / Drizzle, PostgreSQL, Stripe, Node.js / Bun, Docker",
    },
  ],
  education: {
    degree: "Master 2, Expert en Technologies de l'Information",
    school: "EPITECH Lyon",
    period: "2017 - 2022",
    languages: "Français (natif) · Anglais (professionnel)",
  },
};

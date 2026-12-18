import type { CvContent } from "./cvTypes";

export const CV_ES: CvContent = {
  location: "París, Francia",
  rolePrimary: "Tech Lead Front-end",
  roleSecondary: "Ingeniero de Sistemas IA",
  summary:
    "Tech Lead Front-end (7+ años) en fintech, edtech y herramientas de desarrollo. Máster 2 EPITECH, especializado en arquitectura React / TypeScript estricto, design systems, rendimiento web y sistemas de agentes IA.",
  headings: {
    experience: "Experiencia profesional",
    products: "SaaS y Productos en producción",
    openSource: "Open Source y GitHub",
    skills: "Competencias clave",
    education: "Formación e Idiomas",
  },
  experiences: [
    {
      role: "Tech Lead Front-end",
      company: "Nalo (Wealth-Tech)",
      period: "2024 - Presente",
      location: "París",
      bullets: [
        "Promovido a Tech Lead Front-end en ene. 2026: arquitectura web, revisiones técnicas y estándares estrictos de React / TypeScript.",
        "Gobierno del Design System interno junto a Producto y Diseño, mejora de CI y mentoría del equipo front-end.",
      ],
    },
    {
      role: "Ingeniero Front-end / Lead Dev",
      company: "Maskott (EdTech · Tactileo)",
      period: "2021 - 2023",
      location: "Lyon",
      bullets: [
        "Rediseño completo del reproductor interactivo Tactileo en React para decenas de formatos educativos y corrección en cliente.",
        "Arquitectura modular de componentes ricos y liderazgo técnico de la hoja de ruta front-end.",
      ],
    },
    {
      role: "Desarrollador Front-end",
      company: "Ibani / Mt Pelerin (Fintech)",
      period: "2019 - 2020",
      location: "Ginebra",
      bullets: [
        "Evolución del back-office web de administración (Vue.js) y actualizaciones de la aplicación móvil (React Native).",
      ],
    },
    {
      role: "Desarrollador Front-end y Herramientas",
      company: "New Access (Software Bancario)",
      period: "2018",
      location: "Ginebra",
      bullets: [
        "Visualización de grafos de proyectos en Force Layout (Angular, D3.js) y analizador automático de logs de aplicación (C, JS).",
      ],
    },
  ],
  products: [
    {
      name: "Weddi",
      urlLabel: "weddi.events",
      href: "https://weddi.events",
      stack: "Next.js 16 · Turso · Stripe",
      description: "Plataforma SaaS multi-tenant de bodas sobre Shipyard con temas editoriales.",
    },
    {
      name: "Qui dit quoi",
      urlLabel: "quiditquoi.fr",
      href: "https://quiditquoi.fr",
      stack: "Next.js · TypeScript · WCAG 2.2",
      description: "Comparador cívico 2027 con fuentes primarias obligatorias y WCAG 2.2 AA.",
    },
    {
      name: "mauc.ai",
      urlLabel: "mauc.ai",
      href: "https://mauc.ai",
      stack: "Astro 5 · Workers AI · D1",
      description: "Lab SSR en 4 idiomas con guía IA edge, Whisper local y tests sin mocks.",
    },
  ],
  openSource: [
    {
      name: "Prismo",
      urlLabel: "github.com/Tmauc/prismo",
      href: "https://github.com/Tmauc/prismo",
      stack: "React 19 · CSS 60fps · npm",
      description: "Motor holográfico React sin WebGL (10+ rarezas) publicado en npm.",
    },
    {
      name: "Shipyard",
      urlLabel: "github.com/Tmauc/shipyard",
      href: "https://github.com/Tmauc/shipyard",
      stack: "Next.js 16 · Multi-tenant",
      description: "Base SaaS multi-tenant autoprovisionada que impulsa Weddi.",
    },
    {
      name: "Sonar, ccx & Niwa",
      urlLabel: "github.com/Tmauc/sonar",
      href: "https://github.com/Tmauc/sonar",
      stack: "TypeScript · Bun · MCP",
      description: "Suite IA: plano de control Claude Code, cabina MCP y auditoría de agentes.",
    },
  ],
  skills: [
    {
      category: "Front-end & UI",
      items:
        "TypeScript estricto, React 19, Next.js 16, Astro 5, Tailwind v4, Design Systems, WCAG 2.2",
    },
    {
      category: "IA & Tooling",
      items: "Cloudflare Workers AI, MCP, Claude Code / Codex, Effect-TS, Ollama, Whisper local",
    },
    {
      category: "Calidad y Seguridad",
      items: "Playwright, Vitest (sin mocks), ESLint 9, Auditoría Niwa, CSP / HSTS, GitHub Actions",
    },
    {
      category: "Plataforma y Datos",
      items: "Cloudflare Workers y D1, Turso / Drizzle, PostgreSQL, Stripe, Node.js / Bun, Docker",
    },
  ],
  education: {
    degree: "Máster 2 en Ingeniería de Software",
    school: "EPITECH Lyon",
    period: "2017 - 2022",
    languages: "Francés (nativo) · Inglés (profesional)",
  },
};

import type { CvContent } from "./cvTypes";

export const CV_JA: CvContent = {
  location: "フランス・パリ",
  rolePrimary: "フロントエンドテックリード",
  roleSecondary: "AIシステムエンジニア",
  summary:
    "フィンテック、エドテック、開発者ツール領域で7年以上の経験を持つフロントエンドテックリード。EPITECH修士。厳格なReact / TypeScript設計、デザインシステム、監査可能なAI基盤を専門としています。",
  headings: {
    experience: "職務経歴",
    products: "稼働中のSaaS・プロダクト",
    openSource: "オープンソース・GitHub",
    skills: "技術スキル",
    education: "学歴・言語",
  },
  experiences: [
    {
      role: "フロントエンドテックリード",
      company: "Nalo (ウェルス・テック)",
      period: "2024 - 現在",
      location: "パリ",
      bullets: [
        "2026年1月にフロントエンドテックリードへ昇進。Webアーキテクチャ設計、コードレビュー、React / TypeScript品質基準を主導。",
        "プロダクト・デザインと連携し社内デザインシステムを推進。CI品質向上とフロントエンドチームのメンタリングを担当。",
      ],
    },
    {
      role: "フロントエンドエンジニア / リード開発",
      company: "Maskott (EdTech · Tactileo)",
      period: "2021 - 2023",
      location: "リヨン",
      bullets: [
        "対話型学習プレイヤー Tactileo を React で全面刷新し、数十種類の演習形式とクライアント採点を実装。",
        "モジュラーUI基盤の設計とフロントエンドロードマップの技術リードを担当。",
      ],
    },
    {
      role: "フロントエンドエンジニア",
      company: "Ibani / Mt Pelerin (フィンテック)",
      period: "2019 - 2020",
      location: "ジュネーブ",
      bullets: [
        "管理バックオフィスWeb（Vue.js）の機能強化およびモバイルアプリ（React Native）の継続改善を担当。",
      ],
    },
    {
      role: "フロントエンド・ツール開発",
      company: "New Access (金融ソフトウェア)",
      period: "2018",
      location: "ジュネーブ",
      bullets: [
        "Force Layout グラフ可視化UI（Angular、D3.js）およびアプリログ統合解析ツール（C、JS）を構築。",
      ],
    },
  ],
  products: [
    {
      name: "Weddi",
      urlLabel: "weddi.events",
      href: "https://weddi.events",
      stack: "Next.js 16 · Turso · Stripe",
      description: "Shipyard基盤によるマルチテナント結婚式サイトSaaS。",
    },
    {
      name: "Qui dit quoi",
      urlLabel: "quiditquoi.fr",
      href: "https://quiditquoi.fr",
      stack: "Next.js · TypeScript · WCAG 2.2",
      description: "一次出典必須の2027年仏大統領選比較サービス（WCAG 2.2 AA）。",
    },
    {
      name: "mauc.ai",
      urlLabel: "mauc.ai",
      href: "https://mauc.ai",
      stack: "Astro 5 · Workers AI · D1",
      description: "4言語SSRラボ。エッジAI、ブラウザWhisper、モックなしテスト。",
    },
  ],
  openSource: [
    {
      name: "Prismo",
      urlLabel: "github.com/Tmauc/prismo",
      href: "https://github.com/Tmauc/prismo",
      stack: "React 19 · CSS 60fps · npm",
      description: "WebGL不要の60fpsホログラフィックReactライブラリ（npm公開）。",
    },
    {
      name: "Shipyard",
      urlLabel: "github.com/Tmauc/shipyard",
      href: "https://github.com/Tmauc/shipyard",
      stack: "Next.js 16 · マルチテナント",
      description: "Weddiを支えるマルチテナントSaaS自動構築基盤。",
    },
    {
      name: "Sonar, ccx & Niwa",
      urlLabel: "github.com/Tmauc/sonar",
      href: "https://github.com/Tmauc/sonar",
      stack: "TypeScript · Bun · MCP",
      description: "AI開発ツール群：Claude Code管理、MCP監視、エージェント監査。",
    },
  ],
  skills: [
    {
      category: "Front-end & UI",
      items:
        "TypeScript strict, React 19, Next.js 16, Astro 5, Tailwind v4, Design Systems, WCAG 2.2",
    },
    {
      category: "AI & Dev Tooling",
      items: "Cloudflare Workers AI, MCP, Claude Code / Codex, Effect-TS, Ollama, ローカルWhisper",
    },
    {
      category: "品質・セキュリティ",
      items: "Playwright, Vitest (ゼロモック), ESLint 9, Niwa監査, CSP / HSTS, GitHub Actions",
    },
    {
      category: "基盤・データ",
      items: "Cloudflare Workers & D1, Turso / Drizzle, PostgreSQL, Stripe, Node.js / Bun, Docker",
    },
  ],
  education: {
    degree: "ソフトウェア工学 修士（Master 2）",
    school: "EPITECH Lyon",
    period: "2017 - 2022",
    languages: "フランス語（母語） · 英語（ビジネス）",
  },
};

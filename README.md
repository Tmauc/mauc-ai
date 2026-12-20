# mauc.ai

[![CI](https://github.com/Tmauc/mauc-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/Tmauc/mauc-ai/actions/workflows/ci.yml)

Interactive portfolio lab and live CV by [Thomas Mauconduit](https://mauc.ai) (`@Tmauc`), running on Cloudflare Workers.

Built as an engineering showcase for strict front-end architecture, typed Effect-TS pipelines, edge AI guardrails, custom 2D canvas physics, zero-mock testing, and WCAG 2.2 AA accessibility.

- Live lab: **[mauc.ai](https://mauc.ai)** (`en`, `fr`, `es`, `ja`)
- Live CV (1-page A4 print/PDF): **[mauc.ai/cv](https://mauc.ai/cv)**

![mauc.ai preview](public/og/en.png)

## Architecture

| Layer                    | Implementation                                                                                                                                      |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework & edge runtime | Astro 5 (`output: "server"` SSR), React 19 islands, Tailwind CSS v4, `@astrojs/cloudflare`                                                          |
| Data & typed effects     | Effect-TS (`Effect`, `Layer`, `Schema`), Cloudflare D1 (`env.DB`) in prod, native `node:sqlite` in tests and local fallback                         |
| Interactive canvas       | Custom `requestAnimationFrame` physics (spring return, inelastic gravity pocket, card repulsion around open chat) and Riso ink plates               |
| Live demos               | 6 embedded benches including real `@prismojs/react` 60fps cards, Weddi, Qui dit quoi, ccx, Niwa, and Waypoint                                       |
| AI agent (Neko)          | Cloudflare Workers AI (`@cf/meta/llama-3.3-70b-instruct-fp8-fast` with native `json_schema`), optional Gemini/local Ollama, deterministic fallback  |
| Local voice input        | `onnx-community/whisper-tiny` (`q4`) in a browser Web Worker via `@huggingface/transformers` (WebGPU with WASM fallback, zero audio sent to server) |
| i18n & SEO               | 4 locales (`en`, `fr`, `es`, `ja`), `Accept-Language` + cookie negotiation, `hreflang`, JSON-LD, XML sitemap, generated per-locale OG images        |
| Admin studio (`/admin`)  | Projects CRUD, 2-column i18n editor with chunked Workers AI translation, cookieless analytics, redacted AI audit logs                               |

## Engineering rules

The repository enforces its quality bar statically through ESLint 9, TypeScript strict mode, Knip, and CI:

- **Zero `useEffect` / `useLayoutEffect` in `src/components/**`**: banned by ESLint. DOM lifecycles use React 19 ref cleanup callbacks, `useSyncExternalStore`, event handlers, and pure DOM controllers.
- **Zero-mock testing**: `vi.mock`, `vi.doMock`, `vi.stubGlobal`, and `vi.stubEnv` are banned by ESLint. Tests run against real `:memory:` SQLite, real Effect layers, real `node:http` loopback servers, and real Playwright browsers.
- **Small, readable modules**: `max-lines: 140` in `src/**`, `complexity: 14`, no `any`, no double type assertions (`as unknown as`), zero dead code (`knip`).
- **Accessibility**: strict `jsx-a11y`, contrast ratio >= 4.5:1 across all project plates, and 0 violations in `@axe-core/playwright` WCAG 2.2 AA audits.
- **Supply-chain hardening**: Node 26.x pinned in `.nvmrc`, SHA-40 pinned GitHub Actions, restricted pnpm install scripts (`pnpm-workspace.yaml`), and `gitleaks` hygiene.

## Repository layout

```text
db/migrations/        Cloudflare D1 SQL schema
public/               Static assets, mascot WebGL bundle, OG images, security headers
scripts/              Admin PBKDF2 hash generator and OG image generator
src/
  components/
    admin/            Admin studio UI (projects, i18n workbench, analytics, audit logs)
    benches/          6 interactive project demos
    canvas/           2D physics stage, Riso plates, custom SVG emblems
    cv/               4-locale 1-page A4 print-ready CV
    drawers/          Project bench drawer and About studio dossier
    mascot/           Persistent Neko mascot, speech bubble, local voice controls
  i18n/               Locale registry, detection, and JSON dictionaries (en, fr, es, ja)
  knowledge/          Profile context indexed for Neko
  lib/
    agent/            Guardrails, prompt builder, Workers AI / Gemini / Ollama / deterministic runtime
    auth/             PBKDF2-SHA256 (100k) and HMAC-SHA256 session cookies
    cv/               Localized CV data modules
    db/               Effect SqlDriverTag, D1 and node:sqlite drivers, repositories
    physics/          Pure 2D spring, gravity, repulsion, and evasion math
    security/         CSP/HSTS headers, CSRF same-origin check, PII scrubber, rate limits
    voice/            Client-side Whisper Web Worker controller
  pages/              SSR routes (/, /cv, /legal, /privacy, /admin, /api/*, /sitemap.xml)
tests/                Unit, component, loopback integration (Vitest), and E2E + axe (Playwright)
```

## Local development

Requires Node `26.x` (see `.nvmrc`) and `pnpm`.

```bash
pnpm install
cp .dev.vars.example .dev.vars
```

Generate a local admin password hash and session secret, then paste the output into `.dev.vars` (Wrangler parses `.dev.vars` without `$` variable expansion, keeping PBKDF2 hashes intact):

```bash
pnpm run admin:hash
```

Start the dev server:

```bash
pnpm run dev
```

## Verification commands

```bash
pnpm run check:ci    # eslint, astro check, tsc, knip, prettier, vitest
pnpm run build       # Cloudflare Workers SSR production build
pnpm run test:e2e    # Playwright multi-viewport + WCAG 2.2 AA axe audits
pnpm run check:full  # Full CI + build + E2E suite
```

## Security & privacy

- Strict response headers (`CSP`, `HSTS`, `X-Frame-Options`, `Permissions-Policy`) applied in `src/middleware.ts`.
- Same-origin CSRF enforcement on all mutating `/api/*` requests.
- 0ms prompt-injection and SQLi guardrails before any LLM call, plus sliding-window rate limits and a daily LLM call cap (`DAILY_LLM_CALL_CAP`).
- Cookieless first-party analytics and audit logs with daily-salted hashes (`RATE_LIMIT_SECRET`) and automated PII redaction.
- Browser-only Whisper voice transcription with zero audio upload.

import { Effect } from "effect";
import { describe, expect, it } from "vitest";
import { createKnowledgeIndex } from "../../src/knowledge/service";
import { runAgentPipeline } from "../../src/lib/agent/runtime";
import { translateEntriesBatch } from "../../src/lib/agent/translator";
import { SEED_PROJECTS } from "../../src/lib/db/seedData";
import type { ProjectItem } from "../../src/lib/db/projectsRepo";

const PROJECTS: ProjectItem[] = SEED_PROJECTS.map((p) => ({
  id: p.id,
  category: p.category,
  domain: p.domain,
  year: p.year,
  benchKind: p.benchKind,
  accent: p.accent,
  githubUrl: p.githubUrl,
  liveUrl: p.liveUrl,
  stack: p.stack,
  sortOrder: p.sortOrder,
  visible: p.visible,
  title: p.translations.en.title,
  tagline: p.translations.en.tagline,
  summary: p.translations.en.summary,
  highlights: p.translations.en.highlights,
  updatedAt: "2026-12-14",
}));

describe("Cloudflare Workers AI provider", () => {
  const knowledge = createKnowledgeIndex(PROJECTS);

  it("handles parsed JSON object responses and masks provider label in prod", async () => {
    const res = await Effect.runPromise(
      runAgentPipeline({ message: "Show me Waypoint", locale: "en" }, knowledge, {
        workersAi: {
          model: "@cf/meta/llama-3.1-8b-instruct-fp8-fast",
          binding: {
            run: () =>
              Promise.resolve({
                response: {
                  inScope: true,
                  reply: "Waypoint runs typed Effect-TS guardrails.",
                  action: "open_project",
                  targetProjectId: "waypoint",
                  suggestedProjectId: "waypoint",
                  mood: "joy",
                },
              }),
          },
        },
        isProd: true,
      }),
    );
    expect(res.action).toBe("open_project");
    expect(res.targetProjectId).toBe("waypoint");
    expect(res.trace.provider).toBe("edge-llm");
  });

  it("falls back cleanly to deterministic engine when Workers AI fails", async () => {
    const res = await Effect.runPromise(
      runAgentPipeline({ message: "Tell me about Prismo", locale: "en" }, knowledge, {
        workersAi: {
          model: "@cf/meta/llama-3.1-8b-instruct-fp8-fast",
          binding: { run: () => Promise.reject(new Error("Daily neuron quota exceeded")) },
        },
        isProd: true,
      }),
    );
    expect(res.trace.provider).toBe("local");
    expect(res.suggestedProjectId).toBe("prismo");
  });

  it("translates admin i18n batches through Workers AI", async () => {
    const res = await Effect.runPromise(
      translateEntriesBatch({ "hero.role": "Front-end Tech Lead" }, "en", "fr", {
        workersAi: {
          model: "@cf/meta/llama-3.1-8b-instruct-fp8-fast",
          binding: {
            run: () =>
              Promise.resolve({ response: JSON.stringify({ "hero.role": "Tech Lead Front-end" }) }),
          },
        },
      }),
    );
    expect(res.translated["hero.role"]).toBe("Tech Lead Front-end");
    expect(res.provider).toContain("workers-ai:");
  });
});

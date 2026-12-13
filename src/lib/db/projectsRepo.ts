import { Effect } from "effect";
import { hashSourceText } from "../../i18n/translator";
import type { Locale } from "../../i18n/types";
import { SqlDriverTag, type DbError } from "./driver";
import { mapProjectRow, type ProjectItem, type UpsertProjectInput } from "./projectMapper";

export type { ProjectItem, UpsertProjectInput } from "./projectMapper";

export function listProjects(
  locale: Locale,
  options?: { readonly includeHidden?: boolean },
): Effect.Effect<ProjectItem[], DbError, SqlDriverTag> {
  return Effect.gen(function* () {
    const driver = yield* SqlDriverTag;
    const whereClause = options?.includeHidden ? "" : "WHERE p.visible = 1";
    const rows = yield* driver.query(
      `SELECT p.*, t.title, t.tagline, t.summary, t.highlights_json,
              en.title AS en_title, en.tagline AS en_tagline,
              en.summary AS en_summary, en.highlights_json AS en_highlights_json
       FROM projects p
       LEFT JOIN project_translations t ON t.project_id = p.id AND t.locale = ?
       LEFT JOIN project_translations en ON en.project_id = p.id AND en.locale = 'en'
       ${whereClause} ORDER BY p.sort_order ASC, p.id ASC`,
      [locale],
    );
    return rows.map(mapProjectRow);
  });
}

export function upsertProject(
  input: UpsertProjectInput,
): Effect.Effect<void, DbError, SqlDriverTag> {
  return Effect.gen(function* () {
    const driver = yield* SqlDriverTag;
    const now = new Date().toISOString();
    yield* driver.execute(
      `INSERT INTO projects (id, category, domain, year, bench_kind, accent, github_url, live_url, stack_json, sort_order, visible, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET category=excluded.category, domain=excluded.domain, year=excluded.year,
        bench_kind=excluded.bench_kind, accent=excluded.accent, github_url=excluded.github_url,
        live_url=excluded.live_url, stack_json=excluded.stack_json, sort_order=excluded.sort_order,
        visible=excluded.visible, updated_at=excluded.updated_at`,
      [
        input.id,
        input.category,
        input.domain,
        input.year,
        input.benchKind,
        input.accent,
        input.githubUrl,
        input.liveUrl,
        JSON.stringify(input.stack),
        input.sortOrder,
        input.visible ? 1 : 0,
        now,
      ],
    );
    const sourceHash = hashSourceText(`${input.title}|${input.tagline}|${input.summary}`);
    yield* driver.execute(
      `INSERT INTO project_translations (project_id, locale, title, tagline, summary, highlights_json, source_hash, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(project_id, locale) DO UPDATE SET title=excluded.title, tagline=excluded.tagline,
        summary=excluded.summary, highlights_json=excluded.highlights_json, source_hash=excluded.source_hash, updated_at=excluded.updated_at`,
      [
        input.id,
        input.locale,
        input.title,
        input.tagline,
        input.summary,
        JSON.stringify(input.highlights),
        sourceHash,
        now,
      ],
    );
  });
}

export function deleteProject(id: string): Effect.Effect<void, DbError, SqlDriverTag> {
  return Effect.gen(function* () {
    const driver = yield* SqlDriverTag;
    yield* driver.execute("DELETE FROM projects WHERE id = ?", [id]);
  });
}

import { Effect } from "effect";
import { LOCALES } from "../../i18n/registry";
import { hashSourceText } from "../../i18n/translator";
import { makeD1Driver, type D1DatabaseLike } from "./d1Driver";
import { SCHEMA_STATEMENTS, type DbError, type SqlDriver } from "./driver";
import { SEED_PROJECTS } from "./seedData";

const initializedDrivers = new WeakSet<SqlDriver>();
let d1ReadyPromise: Promise<void> | null = null;
let localFallbackPromise: Promise<SqlDriver> | null = null;

export interface RuntimeDbEnv {
  readonly DB?: D1DatabaseLike;
}

export async function resolveSqlDriver(env?: RuntimeDbEnv): Promise<SqlDriver> {
  if (env?.DB) {
    const driver = makeD1Driver(env.DB);
    d1ReadyPromise ??= Effect.runPromise(ensureDatabaseReady(driver)).catch((err: unknown) => {
      d1ReadyPromise = null;
      throw err;
    });
    await d1ReadyPromise;
    return driver;
  }
  if (import.meta.env.PROD) {
    throw new Error("Missing Cloudflare D1 binding: DB");
  }
  localFallbackPromise ??= (async () => {
    const { createNodeSqliteDriver } = await import("./nodeSqliteDriver");
    const { driver } = await createNodeSqliteDriver(".data/tmauc-lab.sqlite");
    await Effect.runPromise(ensureDatabaseReady(driver));
    return driver;
  })();
  return localFallbackPromise;
}

export function ensureDatabaseReady(driver: SqlDriver): Effect.Effect<void, DbError> {
  return Effect.gen(function* () {
    if (initializedDrivers.has(driver)) return;
    for (const stmt of SCHEMA_STATEMENTS) {
      yield* driver.execute(stmt);
    }
    const countRows = yield* driver.query("SELECT COUNT(*) AS cnt FROM projects");
    const count = Number(countRows[0]?.cnt ?? 0);
    if (count === 0) {
      yield* seedInitialProjects(driver);
    }
    initializedDrivers.add(driver);
  });
}

function seedInitialProjects(driver: SqlDriver): Effect.Effect<void, DbError> {
  return Effect.gen(function* () {
    const now = new Date().toISOString();
    for (const project of SEED_PROJECTS) {
      yield* driver.execute(
        `INSERT OR IGNORE INTO projects
          (id, category, domain, year, bench_kind, accent, github_url, live_url, stack_json, sort_order, visible, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          project.id,
          project.category,
          project.domain,
          project.year,
          project.benchKind,
          project.accent,
          project.githubUrl,
          project.liveUrl,
          JSON.stringify(project.stack),
          project.sortOrder,
          project.visible ? 1 : 0,
          now,
        ],
      );
      const en = project.translations.en;
      const sourceHash = hashSourceText(`${en.title}|${en.tagline}|${en.summary}`);
      for (const locale of LOCALES) {
        const tr = project.translations[locale];
        yield* driver.execute(
          `INSERT OR IGNORE INTO project_translations
            (project_id, locale, title, tagline, summary, highlights_json, source_hash, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            project.id,
            locale,
            tr.title,
            tr.tagline,
            tr.summary,
            JSON.stringify(tr.highlights),
            sourceHash,
            now,
          ],
        );
      }
    }
  });
}

import type { APIRoute } from "astro";
import { Effect, Layer, Schema } from "effect";
import { normalizeLocale } from "../../../i18n/registry";
import { LocaleSchema } from "../../../lib/agent/schema";
import { SqlDriverTag } from "../../../lib/db/driver";
import { deleteProject, listProjects, upsertProject } from "../../../lib/db/projectsRepo";
import { resolveSqlDriver } from "../../../lib/db/runtime";
import { readJsonWithLimit } from "../../../lib/security/requestGuard";
import { readServerEnv } from "../../../lib/server/env";

const BenchKindSchema = Schema.Literal(
  "prismo",
  "ccx",
  "niwa",
  "waypoint",
  "weddi",
  "qui-dit-quoi",
  "packguard",
  "none",
);

const ProjectUpsertSchema = Schema.Struct({
  id: Schema.String.pipe(Schema.pattern(/^[a-z0-9][a-z0-9-]{1,40}$/)),
  category: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(40)),
  domain: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(32)),
  year: Schema.String.pipe(Schema.minLength(4), Schema.maxLength(12)),
  benchKind: BenchKindSchema,
  accent: Schema.String.pipe(Schema.pattern(/^#[0-9a-fA-F]{6}$/)),
  githubUrl: Schema.String.pipe(Schema.pattern(/^https:\/\/.+/), Schema.maxLength(240)),
  liveUrl: Schema.NullOr(
    Schema.String.pipe(Schema.pattern(/^https:\/\/.+/), Schema.maxLength(240)),
  ),
  stack: Schema.Array(Schema.String.pipe(Schema.minLength(1), Schema.maxLength(36))).pipe(
    Schema.maxItems(8),
  ),
  sortOrder: Schema.Number.pipe(Schema.int(), Schema.between(0, 999)),
  visible: Schema.Boolean,
  locale: LocaleSchema,
  title: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(80)),
  tagline: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(140)),
  summary: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(420)),
  highlights: Schema.Array(Schema.String.pipe(Schema.minLength(1), Schema.maxLength(120))).pipe(
    Schema.maxItems(6),
  ),
});

const DeleteSchema = Schema.Struct({
  id: Schema.String.pipe(Schema.pattern(/^[a-z0-9][a-z0-9-]{1,40}$/)),
});

export const GET: APIRoute = async ({ url, locals }) => {
  const locale = normalizeLocale(url.searchParams.get("locale"));
  const driver = await resolveSqlDriver(readServerEnv(locals));
  const projects = await Effect.runPromise(
    listProjects(locale, { includeHidden: true }).pipe(
      Effect.provide(Layer.succeed(SqlDriverTag, driver)),
    ),
  );
  return Response.json({ locale, projects });
};

export const POST: APIRoute = async ({ request, locals }) => {
  let raw: unknown;
  try {
    raw = await readJsonWithLimit(request, 12_288);
  } catch {
    return Response.json({ error: "Invalid payload" }, { status: 400 });
  }
  const decoded = Effect.runSync(
    Effect.either(Schema.decodeUnknown(ProjectUpsertSchema)(raw, { onExcessProperty: "error" })),
  );
  if (decoded._tag === "Left") {
    return Response.json({ error: "Invalid project payload" }, { status: 400 });
  }
  const driver = await resolveSqlDriver(readServerEnv(locals));
  await Effect.runPromise(
    upsertProject(decoded.right).pipe(Effect.provide(Layer.succeed(SqlDriverTag, driver))),
  );
  return Response.json({ ok: true, id: decoded.right.id });
};

export const DELETE: APIRoute = async ({ request, locals }) => {
  let raw: unknown;
  try {
    raw = await readJsonWithLimit(request, 1024);
  } catch {
    return Response.json({ error: "Invalid payload" }, { status: 400 });
  }
  const decoded = Effect.runSync(
    Effect.either(Schema.decodeUnknown(DeleteSchema)(raw, { onExcessProperty: "error" })),
  );
  if (decoded._tag === "Left") {
    return Response.json({ error: "Invalid project id" }, { status: 400 });
  }
  const driver = await resolveSqlDriver(readServerEnv(locals));
  await Effect.runPromise(
    deleteProject(decoded.right.id).pipe(Effect.provide(Layer.succeed(SqlDriverTag, driver))),
  );
  return Response.json({ ok: true });
};

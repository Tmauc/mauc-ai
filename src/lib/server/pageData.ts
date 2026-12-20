import { Effect, Layer } from "effect";
import { mergeMessageOverrides } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import { SqlDriverTag } from "../db/driver";
import { getI18nOverridesMap } from "../db/i18nRepo";
import { listProjects, type ProjectItem } from "../db/projectsRepo";
import { resolveSqlDriver } from "../db/runtime";
import { SEED_PROJECTS } from "../db/seedData";
import { normalizeSiteOrigin, readServerEnv } from "./env";

export interface PublicPageData {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly projects: readonly ProjectItem[];
  readonly siteUrl: string;
}

function fallbackSeedProjects(locale: Locale): ProjectItem[] {
  return SEED_PROJECTS.filter((p) => p.visible).map((p) => {
    const tr = p.translations[locale];
    return {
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
      title: tr.title,
      tagline: tr.tagline,
      summary: tr.summary,
      highlights: tr.highlights,
      updatedAt: "",
    };
  });
}

export async function loadPublicPageData(
  locale: Locale,
  locals: App.Locals | undefined,
): Promise<PublicPageData> {
  const env = readServerEnv(locals);
  let projects: readonly ProjectItem[] = fallbackSeedProjects(locale);
  let overrides = new Map<string, string>();
  try {
    const driver = await resolveSqlDriver(env);
    const layer = Layer.succeed(SqlDriverTag, driver);
    const [dbProjects, dbOverrides] = await Effect.runPromise(
      Effect.all([listProjects(locale), getI18nOverridesMap(locale)]).pipe(Effect.provide(layer)),
    );
    projects = dbProjects;
    overrides = dbOverrides;
  } catch (err) {
    console.warn("Public D1 lookup failed, falling back to bundled data", err);
  }

  return {
    locale,
    messages: mergeMessageOverrides(locale, overrides),
    projects,
    siteUrl: normalizeSiteOrigin(env.SITE_URL),
  };
}

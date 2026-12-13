import { Effect, Layer } from "effect";
import { mergeMessageOverrides } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import { SqlDriverTag } from "../db/driver";
import { getI18nOverridesMap } from "../db/i18nRepo";
import { listProjects, type ProjectItem } from "../db/projectsRepo";
import { resolveSqlDriver } from "../db/runtime";
import { readServerEnv } from "./env";

export interface PublicPageData {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly projects: readonly ProjectItem[];
  readonly siteUrl: string;
}

export async function loadPublicPageData(
  locale: Locale,
  locals: App.Locals | undefined,
): Promise<PublicPageData> {
  const env = readServerEnv(locals);
  const driver = await resolveSqlDriver(env);
  const layer = Layer.succeed(SqlDriverTag, driver);

  const [projects, overrides] = await Effect.runPromise(
    Effect.all([listProjects(locale), getI18nOverridesMap(locale)]).pipe(Effect.provide(layer)),
  );

  return {
    locale,
    messages: mergeMessageOverrides(locale, overrides),
    projects,
    siteUrl: env.SITE_URL ?? "https://mauc.ai",
  };
}

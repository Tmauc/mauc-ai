import type { Locale, LocaleConfig, SiteSubPath } from "./types";

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALES: readonly Locale[] = ["en", "fr", "es", "ja"] as const;

export const LOCALE_CONFIGS: Record<Locale, LocaleConfig> = {
  en: {
    code: "en",
    bcp47: "en-US",
    nativeLabel: "English",
    shortLabel: "EN",
    englishName: "English",
    whisperIso: "en",
    whisperName: "english",
    pathPrefix: "",
    minDeflectionChars: 16,
  },
  fr: {
    code: "fr",
    bcp47: "fr-FR",
    nativeLabel: "Français",
    shortLabel: "FR",
    englishName: "French",
    whisperIso: "fr",
    whisperName: "french",
    pathPrefix: "/fr",
    minDeflectionChars: 16,
  },
  es: {
    code: "es",
    bcp47: "es-ES",
    nativeLabel: "Español",
    shortLabel: "ES",
    englishName: "Spanish",
    whisperIso: "es",
    whisperName: "spanish",
    pathPrefix: "/es",
    minDeflectionChars: 16,
  },
  ja: {
    code: "ja",
    bcp47: "ja-JP",
    nativeLabel: "日本語",
    shortLabel: "JA",
    englishName: "Japanese",
    whisperIso: "ja",
    whisperName: "japanese",
    pathPrefix: "/ja",
    minDeflectionChars: 8,
  },
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "fr" || value === "es" || value === "ja";
}

export function normalizeLocale(value: string | null | undefined): Locale {
  if (!value) return DEFAULT_LOCALE;
  const base = value.toLowerCase().split(/[-_]/)[0] ?? "";
  return isLocale(base) ? base : DEFAULT_LOCALE;
}

export function homePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "/" : `${LOCALE_CONFIGS[locale].pathPrefix}/`;
}

export function localizedPath(locale: Locale, subPath: SiteSubPath): string {
  if (subPath === "") return homePath(locale);
  return `${LOCALE_CONFIGS[locale].pathPrefix}/${subPath}`;
}

export function labProjectPath(locale: Locale, projectId: string): string {
  return `${localizedPath(locale, "lab")}?project=${encodeURIComponent(projectId)}`;
}

export const SITE_SUB_PATHS: readonly SiteSubPath[] = ["", "lab", "cv", "legal", "privacy"];

export function isKnownPublicPath(pathname: string): boolean {
  for (const locale of LOCALES) {
    for (const subPath of SITE_SUB_PATHS) {
      if (localizedPath(locale, subPath) === pathname) return true;
    }
  }
  return false;
}

export interface AlternateHref {
  readonly hreflang: string;
  readonly href: string;
}

export function buildAlternateLinks(siteOrigin: string, subPath: SiteSubPath): AlternateHref[] {
  const origin = siteOrigin.replace(/\/$/, "");
  const links: AlternateHref[] = LOCALES.map((code) => ({
    hreflang: code,
    href: `${origin}${localizedPath(code, subPath)}`,
  }));
  links.push({
    hreflang: "x-default",
    href: `${origin}${localizedPath(DEFAULT_LOCALE, subPath)}`,
  });
  return links;
}

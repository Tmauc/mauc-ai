export type Locale = "en" | "fr" | "es" | "ja";

export type SiteSubPath = "" | "lab" | "legal" | "privacy" | "cv";

export interface LocaleConfig {
  readonly code: Locale;
  readonly bcp47: string;
  readonly nativeLabel: string;
  readonly shortLabel: string;
  readonly englishName: string;
  readonly whisperIso: string;
  readonly whisperName: string;
  readonly pathPrefix: string;
  readonly labPath: string;
  readonly legalPath: string;
  readonly privacyPath: string;
  readonly cvPath: string;
  readonly minDeflectionChars: number;
}

export type MessageDict = Record<string, string>;

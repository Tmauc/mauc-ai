import type { Locale } from "../../i18n/types";
import { CV_EN } from "./cvEn";
import { CV_ES } from "./cvEs";
import { CV_FR } from "./cvFr";
import { CV_JA } from "./cvJa";
import type { CvContent } from "./cvTypes";

export type { CvContent } from "./cvTypes";

const CV_BY_LOCALE: Record<Locale, CvContent> = {
  en: CV_EN,
  fr: CV_FR,
  es: CV_ES,
  ja: CV_JA,
};

export function getCvContent(locale: Locale): CvContent {
  return CV_BY_LOCALE[locale];
}

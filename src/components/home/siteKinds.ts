export const SITE_KINDS = ["gelato", "restaurant", "architect"] as const;
export type SiteKind = (typeof SITE_KINDS)[number];

const FULL_WIDTH = /[\u2e80-\u9fff\uac00-\ud7af\uff01-\uff60]/;

/** Rough width of a name in average Latin letters, so CSS can size it to its site. */
export function measureName(name: string): number {
  const units = Array.from(name).reduce((sum, char) => sum + (FULL_WIDTH.test(char) ? 1.9 : 1), 0);
  return Math.max(units, 7);
}

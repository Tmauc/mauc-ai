import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";

export type HomeInk = "orange" | "blue" | "green" | "yellow";

interface HomeNeed {
  readonly id: 1 | 2 | 3 | 4;
  readonly ink: HomeInk;
}

export const HOME_NEEDS: readonly HomeNeed[] = [
  { id: 1, ink: "orange" },
  { id: 2, ink: "blue" },
  { id: 3, ink: "green" },
  { id: 4, ink: "yellow" },
];

export function buildBriefHref(
  messages: MessageDict,
  locale: string,
  wanted: ReadonlySet<HomeInk>,
): string {
  const items = HOME_NEEDS.filter((need) => wanted.has(need.ink)).map((need) =>
    t(messages, `home.need.${need.id}`),
  );
  const list = new Intl.ListFormat(locale, { type: "conjunction" }).format(items);
  const subject = encodeURIComponent(t(messages, "home.need.subject", { list }));
  const body = encodeURIComponent(t(messages, "home.need.body", { list }));
  return `mailto:contact@mauc.ai?subject=${subject}&body=${body}`;
}

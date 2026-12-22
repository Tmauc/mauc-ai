import { t } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import { CONTACT_MAILTO } from "../../lib/contact";

export const HOME_NEEDS = ["website", "assistant", "privacy", "automation"] as const;
export type HomeNeedId = (typeof HOME_NEEDS)[number];

export const HOME_INKS: Readonly<Record<HomeNeedId, string>> = {
  website: "orange",
  assistant: "blue",
  privacy: "green",
  automation: "yellow",
};

export function buildBriefHref(
  messages: MessageDict,
  locale: Locale,
  wanted: ReadonlySet<HomeNeedId>,
): string {
  const items = HOME_NEEDS.filter((need) => wanted.has(need)).map((need) =>
    t(messages, `home.need.${need}`),
  );
  const list = new Intl.ListFormat(locale, { type: "conjunction" }).format(items);
  const subject = encodeURIComponent(t(messages, "home.need.subject", { list }));
  const body = encodeURIComponent(t(messages, "home.need.body", { list }));
  return `${CONTACT_MAILTO}?subject=${subject}&body=${body}`;
}

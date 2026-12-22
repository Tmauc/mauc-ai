import { localizedPath } from "../../i18n/registry";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict, SiteSubPath } from "../../i18n/types";
import { CONTACT_MAILTO } from "../../lib/contact";
import { openAboutDrawer, triggerCanvasReset } from "../../stores/labStore";
import { LocaleMenu } from "./LocaleMenu";

interface HeaderControlsProps {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly showLabActions: boolean;
  readonly subPath: SiteSubPath;
}

const NAV_ITEM_CLS =
  "inline-flex h-8 cursor-pointer items-center justify-center rounded-md px-2.5 font-mono text-xs transition-colors hover:bg-[var(--lab-surface)] max-sm:h-11 max-sm:min-w-11 max-sm:text-sm";
const NAV_LINK_CLS = `${NAV_ITEM_CLS} text-[var(--lab-muted)] hover:text-[var(--lab-ink)]`;

export function HeaderControls({ locale, messages, showLabActions, subPath }: HeaderControlsProps) {
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      {showLabActions ? (
        <>
          <button type="button" onClick={openAboutDrawer} className={NAV_LINK_CLS}>
            {t(messages, "nav.about")}
          </button>
          <a href={localizedPath(locale, "cv")} className={NAV_LINK_CLS}>
            {t(messages, "nav.cv")}
          </a>
          <button
            type="button"
            onClick={triggerCanvasReset}
            className={`max-lg:hidden ${NAV_LINK_CLS}`}
          >
            {t(messages, "nav.reset")}
          </button>
          <span aria-hidden="true" className="mx-0.5 h-3.5 w-px bg-[var(--lab-line)]" />
        </>
      ) : (
        <nav
          aria-label={t(messages, "a11y.primaryNav")}
          className="flex items-center gap-0.5 sm:gap-1"
        >
          {subPath === "" ? (
            <a href="#services" className={`max-sm:hidden ${NAV_LINK_CLS}`}>
              {t(messages, "nav.services")}
            </a>
          ) : null}
          <a href={localizedPath(locale, "lab")} className={NAV_LINK_CLS}>
            {t(messages, "nav.lab")}
          </a>
          <a href={localizedPath(locale, "cv")} className={NAV_LINK_CLS}>
            {t(messages, "nav.cv")}
          </a>
          <a
            href={subPath === "" ? "#contact" : CONTACT_MAILTO}
            className={`max-sm:hidden ${NAV_ITEM_CLS} font-medium text-[var(--lab-ink)]`}
          >
            {t(messages, "nav.contact")}
          </a>
          <span aria-hidden="true" className="mx-0.5 h-3.5 w-px bg-[var(--lab-line)]" />
        </nav>
      )}

      <LocaleMenu locale={locale} messages={messages} subPath={subPath} />
    </div>
  );
}

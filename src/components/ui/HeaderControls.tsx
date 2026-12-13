import { LOCALE_COOKIE_NAME } from "../../i18n/detect";
import { LOCALE_CONFIGS, LOCALES, localizedPath } from "../../i18n/registry";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import { openAboutDrawer, triggerCanvasReset } from "../../stores/labStore";

interface HeaderControlsProps {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly showLabActions: boolean;
  readonly subPath: "" | "legal" | "privacy";
}

export function HeaderControls({ locale, messages, showLabActions, subPath }: HeaderControlsProps) {
  const selectLocale = (next: Locale): void => {
    document.cookie = `${LOCALE_COOKIE_NAME}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {showLabActions ? (
        <>
          <button
            type="button"
            onClick={openAboutDrawer}
            className="min-h-10 rounded-lg border border-[var(--lab-line)] bg-[var(--lab-surface)] px-3 font-mono text-xs text-[var(--lab-ink)] hover:border-[var(--lab-line-strong)]"
          >
            {t(messages, "nav.about")}
          </button>
          <button
            type="button"
            onClick={triggerCanvasReset}
            className="hidden min-h-10 rounded-lg border border-[var(--lab-line)] bg-[var(--lab-surface)] px-3 font-mono text-xs text-[var(--lab-muted)] hover:border-[var(--lab-line-strong)] hover:text-[var(--lab-ink)] lg:inline-flex lg:items-center"
          >
            {t(messages, "nav.reset")}
          </button>
        </>
      ) : null}

      <nav
        aria-label={t(messages, "a11y.languageSwitcher")}
        className="flex items-center rounded-lg border border-[var(--lab-line)] bg-[var(--lab-surface)] p-0.5"
      >
        {LOCALES.map((code) => {
          const active = code === locale;
          return (
            <a
              key={code}
              href={localizedPath(code, subPath)}
              hrefLang={code}
              aria-current={active ? "page" : undefined}
              onClick={() => {
                selectLocale(code);
              }}
              className={`inline-flex min-h-9 min-w-9 items-center justify-center rounded-md px-2 font-mono text-xs transition-colors ${
                active
                  ? "bg-[var(--lab-ink)] font-medium text-[var(--lab-surface)]"
                  : "text-[var(--lab-muted)] hover:text-[var(--lab-ink)]"
              }`}
            >
              {LOCALE_CONFIGS[code].shortLabel}
            </a>
          );
        })}
      </nav>
    </div>
  );
}

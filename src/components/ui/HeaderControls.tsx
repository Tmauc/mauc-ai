import { useCallback, useState } from "react";
import { LOCALE_COOKIE_NAME } from "../../i18n/detect";
import { LOCALE_CONFIGS, LOCALES, localizedPath } from "../../i18n/registry";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict, SiteSubPath } from "../../i18n/types";
import { openAboutDrawer, triggerCanvasReset } from "../../stores/labStore";

interface HeaderControlsProps {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly showLabActions: boolean;
  readonly subPath: SiteSubPath;
}

const NAV_LINK_CLS =
  "inline-flex h-8 items-center rounded-md px-2.5 font-mono text-xs text-[var(--lab-muted)] transition-colors hover:bg-[var(--lab-surface)] hover:text-[var(--lab-ink)]";

export function HeaderControls({ locale, messages, showLabActions, subPath }: HeaderControlsProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const selectLocale = (next: Locale): void => {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${LOCALE_COOKIE_NAME}=${next}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    setMenuOpen(false);
  };

  const bindMenuRef = useCallback(
    (el: HTMLDivElement | null) => {
      if (!el || !menuOpen) return;
      const onOutside = (ev: MouseEvent): void => {
        if (!el.contains(ev.target as Node)) setMenuOpen(false);
      };
      const onKey = (ev: KeyboardEvent): void => {
        if (ev.key === "Escape") setMenuOpen(false);
      };
      document.addEventListener("mousedown", onOutside);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("mousedown", onOutside);
        document.removeEventListener("keydown", onKey);
      };
    },
    [menuOpen],
  );

  return (
    <div className="flex items-center gap-1 sm:gap-2">
      {showLabActions ? (
        <>
          <button
            type="button"
            onClick={openAboutDrawer}
            className={`${NAV_LINK_CLS} cursor-pointer`}
          >
            {t(messages, "nav.about")}
          </button>
          <a href={localizedPath(locale, "cv")} className={NAV_LINK_CLS}>
            {t(messages, "nav.cv")}
          </a>
          <button
            type="button"
            onClick={triggerCanvasReset}
            className={`hidden cursor-pointer lg:inline-flex ${NAV_LINK_CLS}`}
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
            href={subPath === "" ? "#contact" : "mailto:contact@mauc.ai"}
            className="hidden h-8 items-center rounded-md px-2.5 font-mono text-xs font-medium text-[var(--lab-ink)] transition-colors hover:bg-[var(--lab-surface)] sm:inline-flex"
          >
            {t(messages, "nav.contact")}
          </a>
          <span aria-hidden="true" className="mx-0.5 h-3.5 w-px bg-[var(--lab-line)]" />
        </nav>
      )}

      <div className="relative" ref={bindMenuRef}>
        <button
          type="button"
          onClick={() => {
            setMenuOpen((prev) => !prev);
          }}
          aria-expanded={menuOpen}
          aria-label={t(messages, "a11y.languageSwitcher")}
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--lab-line)] bg-[var(--lab-surface)]/80 px-2.5 font-mono text-[11px] font-medium text-[var(--lab-ink)] transition-colors hover:border-[var(--lab-line-strong)] hover:bg-[var(--lab-surface)]"
        >
          <span>{LOCALE_CONFIGS[locale].shortLabel}</span>
        </button>

        {menuOpen ? (
          <nav
            aria-label={t(messages, "a11y.languageSwitcher")}
            className="lab-popover-in absolute right-0 z-40 mt-1.5 w-36 overflow-hidden rounded-xl border border-[var(--lab-line)] bg-[var(--lab-surface)] p-1 shadow-[0_12px_32px_rgba(17,17,16,0.12)]"
          >
            {LOCALES.map((code) => {
              const active = code === locale;
              const cfg = LOCALE_CONFIGS[code];
              return (
                <a
                  key={code}
                  href={localizedPath(code, subPath)}
                  hrefLang={code}
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    selectLocale(code);
                  }}
                  className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors ${active ? "bg-[var(--lab-ink)] font-medium text-[var(--lab-surface)]" : "text-[var(--lab-ink)] hover:bg-[var(--lab-bg)]"}`}
                >
                  <span>{cfg.nativeLabel}</span>
                  <span
                    className={`font-mono text-[10px] ${active ? "text-white/75" : "text-[var(--lab-muted)]"}`}
                  >
                    {cfg.shortLabel}
                  </span>
                </a>
              );
            })}
          </nav>
        ) : null}
      </div>
    </div>
  );
}

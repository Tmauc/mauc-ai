import { useCallback, useRef, useState } from "react";
import { localizedPath } from "../../i18n/registry";
import { t } from "../../i18n/translator";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "../../lib/contact";
import type { Locale, MessageDict } from "../../i18n/types";
import { DrawerShell } from "../ui/DrawerShell";
import { AboutEmblem } from "./AboutEmblem";
import { AboutStackTabs, AboutTimeline } from "./AboutSections";

interface AboutDrawerProps {
  readonly open: boolean;
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly onClose: () => void;
}

const PRINCIPLE_KEYS = ["about.principle1", "about.principle2", "about.principle3"] as const;

export function AboutDrawer({ open, locale, messages, onClose }: AboutDrawerProps) {
  const [activeStopId, setActiveStopId] = useState<string>("nalo");
  const [domainId, setDomainId] = useState<string>("frontend");
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const clearTimerOnUnmount = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = (): void => {
    void navigator.clipboard
      .writeText(CONTACT_EMAIL)
      .then(() => {
        if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        setCopied(true);
        copyTimerRef.current = window.setTimeout(() => {
          setCopied(false);
          copyTimerRef.current = null;
        }, 1800);
      })
      .catch(() => undefined);
  };

  return (
    <DrawerShell
      open={open}
      titleId="about-drawer-title"
      eyebrow={t(messages, "about.eyebrow")}
      title={t(messages, "about.title")}
      closeLabel={t(messages, "a11y.closeDrawer")}
      onClose={onClose}
      headerTheme={{ plate: "#1a1a18", ink: "#ffffff", emblem: <AboutEmblem /> }}
    >
      <div
        ref={clearTimerOnUnmount}
        className="space-y-6 text-sm leading-relaxed text-[var(--lab-ink)]"
      >
        <div className="space-y-3.5">
          <p className="text-[14.5px] leading-relaxed text-[var(--lab-ink)]">
            {t(messages, "about.bio")}
          </p>
          <div className="grid grid-cols-3 gap-2 font-mono">
            <div className="rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-bg)] p-2.5">
              <div className="text-[9px] text-[var(--lab-muted)] uppercase">Now</div>
              <div className="mt-0.5 text-xs font-bold text-[var(--lab-ink)]">Nalo · Lead</div>
            </div>
            <div className="rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-bg)] p-2.5">
              <div className="text-[9px] text-[var(--lab-muted)] uppercase">Experience</div>
              <div className="mt-0.5 text-xs font-bold text-[var(--lab-ink)]">7+ years</div>
            </div>
            <div className="rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-bg)] p-2.5">
              <div className="text-[9px] text-[var(--lab-muted)] uppercase">Degree</div>
              <div className="mt-0.5 text-xs font-bold text-[var(--lab-ink)]">EPITECH M2</div>
            </div>
          </div>
        </div>

        <AboutTimeline messages={messages} activeStopId={activeStopId} onSelect={setActiveStopId} />

        <AboutStackTabs messages={messages} domainId={domainId} onSelect={setDomainId} />

        <section className="space-y-2">
          <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--lab-muted)] uppercase">
            {t(messages, "about.principlesTitle")}
          </h3>
          <ol className="space-y-1.5">
            {PRINCIPLE_KEYS.map((key, idx) => (
              <li
                key={key}
                className="flex items-start gap-2.5 rounded-lg border border-[var(--lab-line)] bg-[var(--lab-bg)] px-3 py-2 text-xs text-[var(--lab-ink)]"
              >
                <span className="font-mono text-[10px] font-bold text-[var(--lab-muted)]">
                  0{idx + 1}
                </span>
                <span>{t(messages, key)}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="flex flex-wrap gap-2.5 border-t border-[var(--lab-line)] pt-5">
          <a
            href={localizedPath(locale, "cv")}
            className="inline-flex min-h-11 items-center rounded-[6px] border border-[#111110] bg-[#111110] px-4 text-sm font-semibold text-white shadow-[3px_3px_0_#ff6b35] transition-transform hover:-translate-y-0.5"
          >
            {t(messages, "nav.cv")} ↗
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-[6px] border border-[#111110] bg-[#ffe14d] px-4 text-sm font-semibold text-[#111110] shadow-[3px_3px_0_#111110] transition-transform hover:-translate-y-0.5"
          >
            GitHub ↗
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-[6px] border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-4 text-sm font-medium text-[var(--lab-ink)] hover:bg-[var(--lab-bg)]"
          >
            LinkedIn ↗
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-11 cursor-pointer items-center rounded-[6px] border border-[var(--lab-line-strong)] bg-[var(--lab-bg)] px-3.5 font-mono text-xs font-medium text-[var(--lab-ink)] hover:border-[var(--lab-ink)]"
          >
            {copied ? "Copied ✓" : CONTACT_EMAIL}
          </button>
        </div>
      </div>
    </DrawerShell>
  );
}

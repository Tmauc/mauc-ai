import { useCallback, useRef, useState } from "react";
import { localizedPath } from "../../i18n/registry";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";

interface CvToolbarProps {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly shareUrl: string;
}

export function CvToolbar({ locale, messages, shareUrl }: CvToolbarProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const bindCleanup = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = (): void => {
    void navigator.clipboard
      .writeText(shareUrl)
      .then(() => {
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        setCopied(true);
        timerRef.current = window.setTimeout(() => {
          setCopied(false);
          timerRef.current = null;
        }, 1800);
      })
      .catch(() => undefined);
  };

  const handleExportPdf = (): void => {
    const previousTitle = document.title;
    document.title = `Thomas-Mauconduit-CV-${locale.toUpperCase()}-2026`;
    window.print();
    window.setTimeout(() => {
      document.title = previousTitle;
    }, 300);
  };

  return (
    <div
      ref={bindCleanup}
      className="mx-auto mb-5 flex w-full max-w-[820px] flex-wrap items-center justify-between gap-3 print:hidden"
    >
      <a
        href={localizedPath(locale, "")}
        className="inline-flex min-h-10 items-center font-mono text-xs text-[var(--lab-muted)] transition-colors hover:text-[var(--lab-ink)] hover:underline"
      >
        ← {t(messages, "nav.backHome")}
      </a>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-10 cursor-pointer items-center rounded-[6px] border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-3.5 font-mono text-xs font-medium text-[var(--lab-ink)] transition-colors hover:border-[var(--lab-ink)]"
        >
          {copied ? `${t(messages, "cv.copied")} ✓` : t(messages, "cv.copyLink")}
        </button>
        <button
          type="button"
          onClick={handleExportPdf}
          className="inline-flex min-h-10 cursor-pointer items-center rounded-[6px] border border-[#111110] bg-[#111110] px-4 font-mono text-xs font-semibold text-white shadow-[3px_3px_0_#ff6b35] transition-transform hover:-translate-y-0.5"
        >
          {t(messages, "cv.exportPdf")}
        </button>
      </div>
    </div>
  );
}

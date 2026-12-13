import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import { DrawerShell } from "../ui/DrawerShell";

interface AboutDrawerProps {
  readonly open: boolean;
  readonly messages: MessageDict;
  readonly onClose: () => void;
}

export function AboutDrawer({ open, messages, onClose }: AboutDrawerProps) {
  return (
    <DrawerShell
      open={open}
      titleId="about-drawer-title"
      eyebrow={t(messages, "about.eyebrow")}
      title={t(messages, "about.title")}
      closeLabel={t(messages, "a11y.closeDrawer")}
      onClose={onClose}
    >
      <div className="space-y-6 text-sm leading-relaxed text-[var(--lab-ink)]">
        <div>
          <p className="font-medium text-[var(--lab-ink)]">{t(messages, "about.subtitle")}</p>
          <p className="mt-2 text-[var(--lab-muted)]">{t(messages, "about.bio")}</p>
        </div>

        <section className="space-y-2">
          <h3 className="font-mono text-xs font-medium tracking-wider text-[var(--lab-muted)] uppercase">
            {t(messages, "about.experienceTitle")}
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="rounded-lg border border-[var(--lab-line)] bg-[var(--lab-bg)] p-3">
              {t(messages, "about.exp.nalo")}
            </li>
            <li className="rounded-lg border border-[var(--lab-line)] bg-[var(--lab-bg)] p-3">
              {t(messages, "about.exp.maskott")}
            </li>
            <li className="rounded-lg border border-[var(--lab-line)] bg-[var(--lab-bg)] p-3">
              {t(messages, "about.exp.geneva")}
            </li>
          </ul>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-mono text-xs font-medium tracking-wider text-[var(--lab-muted)] uppercase">
            {t(messages, "about.educationTitle")}
          </h3>
          <p>{t(messages, "about.education")}</p>
        </section>

        <section className="space-y-2">
          <h3 className="font-mono text-xs font-medium tracking-wider text-[var(--lab-muted)] uppercase">
            {t(messages, "about.principlesTitle")}
          </h3>
          <ul className="space-y-1.5 text-xs text-[var(--lab-muted)]">
            <li>• {t(messages, "about.principle1")}</li>
            <li>• {t(messages, "about.principle2")}</li>
            <li>• {t(messages, "about.principle3")}</li>
          </ul>
        </section>

        <div className="flex flex-wrap gap-3 border-t border-[var(--lab-line)] pt-5">
          <a
            href="https://github.com/Tmauc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg bg-[var(--lab-ink)] px-4 text-sm font-medium text-[var(--lab-surface)]"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/tmauc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg border border-[var(--lab-line-strong)] px-4 text-sm font-medium text-[var(--lab-ink)]"
          >
            LinkedIn ↗
          </a>
          <a
            href="mailto:contact@mauc.ai"
            className="inline-flex min-h-11 items-center rounded-lg border border-[var(--lab-line-strong)] px-4 text-sm font-medium text-[var(--lab-ink)]"
          >
            contact@mauc.ai
          </a>
        </div>
      </div>
    </DrawerShell>
  );
}

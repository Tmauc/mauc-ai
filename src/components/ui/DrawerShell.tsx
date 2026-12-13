import type { ReactNode } from "react";
import { attachDialogFocusTrap } from "../../lib/dom/focusTrap";

interface DrawerShellProps {
  readonly open: boolean;
  readonly titleId: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly closeLabel: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

export function DrawerShell({
  open,
  titleId,
  eyebrow,
  title,
  closeLabel,
  onClose,
  children,
}: DrawerShellProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label={closeLabel}
        onClick={onClose}
        className="fixed inset-0 z-40 cursor-default bg-black/25 backdrop-blur-[1px]"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        ref={(el) => {
          if (!el) return;
          return attachDialogFocusTrap(el, onClose);
        }}
        className="relative z-50 flex h-full w-full max-w-[540px] flex-col overflow-y-auto border-l border-[var(--lab-line)] bg-[var(--lab-surface)] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--lab-line)] bg-[var(--lab-surface)]/95 px-6 py-5 backdrop-blur-sm">
          <div>
            <p className="font-mono text-xs tracking-wider text-[var(--lab-muted)] uppercase">
              {eyebrow}
            </p>
            <h2
              id={titleId}
              className="mt-1 text-xl font-semibold tracking-tight text-[var(--lab-ink)]"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--lab-line)] text-sm font-medium text-[var(--lab-ink)] transition-colors hover:bg-[var(--lab-bg)]"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 px-6 py-6">{children}</div>
      </aside>
    </div>
  );
}

import { useCallback, useRef, type ReactNode } from "react";
import { attachDialogFocusTrap } from "../../lib/dom/focusTrap";

interface DrawerHeaderTheme {
  readonly plate: string;
  readonly ink: string;
  readonly emblem?: ReactNode;
}

interface DrawerShellProps {
  readonly open: boolean;
  readonly titleId: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly closeLabel: string;
  readonly onClose: () => void;
  readonly headerTheme?: DrawerHeaderTheme;
  readonly children: ReactNode;
}

function DrawerHeader({
  titleId,
  eyebrow,
  title,
  closeLabel,
  onClose,
  headerTheme,
}: {
  readonly titleId: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly closeLabel: string;
  readonly onClose: () => void;
  readonly headerTheme?: DrawerHeaderTheme;
}) {
  const headerStyle = headerTheme
    ? { backgroundColor: headerTheme.plate, color: headerTheme.ink }
    : undefined;
  return (
    <div
      style={headerStyle}
      className={`sticky top-0 z-10 border-b px-6 py-5 ${
        headerTheme
          ? "border-[#111110]/15"
          : "border-[var(--lab-line)] bg-[var(--lab-surface)]/95 backdrop-blur-sm"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p
            className={`font-mono text-[11px] font-medium tracking-wider uppercase ${
              headerTheme ? "" : "text-[var(--lab-muted)]"
            }`}
          >
            {eyebrow}
          </p>
          <h2 id={titleId} className="mt-1 text-2xl font-semibold tracking-[-0.025em]">
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          style={headerTheme ? { color: headerTheme.ink } : undefined}
          className={`inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border text-sm font-medium transition-colors ${
            headerTheme
              ? "border-current/30 bg-black/5 hover:bg-black/10"
              : "border-[var(--lab-line)] text-[var(--lab-ink)] hover:bg-[var(--lab-bg)]"
          }`}
        >
          ✕
        </button>
      </div>
      {headerTheme?.emblem ? (
        <div className="mt-3 flex h-[74px] items-center justify-start">{headerTheme.emblem}</div>
      ) : null}
    </div>
  );
}

export function DrawerShell({
  open,
  titleId,
  eyebrow,
  title,
  closeLabel,
  onClose,
  headerTheme,
  children,
}: DrawerShellProps) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const bindFocusTrap = useCallback(
    (el: HTMLElement | null) => {
      if (!el || !open) return;
      return attachDialogFocusTrap(el, () => {
        onCloseRef.current();
      });
    },
    [open],
  );

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 flex justify-end ${open ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onClose}
        className={`lab-drawer-backdrop fixed inset-0 z-40 cursor-default bg-black/25 backdrop-blur-[2px] ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        role={open ? "dialog" : undefined}
        aria-modal={open ? "true" : undefined}
        aria-labelledby={open ? titleId : undefined}
        tabIndex={open ? -1 : undefined}
        ref={bindFocusTrap}
        className={`lab-drawer-panel relative z-50 flex h-full w-full max-w-[540px] flex-col overflow-y-auto border-l border-[var(--lab-ink)]/20 bg-[var(--lab-surface)] shadow-2xl ${
          open ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        {open ? (
          <>
            <DrawerHeader
              titleId={titleId}
              eyebrow={eyebrow}
              title={title}
              closeLabel={closeLabel}
              onClose={onClose}
              headerTheme={headerTheme}
            />
            <div className="flex-1 px-6 py-6">{children}</div>
          </>
        ) : null}
      </aside>
    </div>
  );
}

import { useCallback, useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";

const NUDGE_KEYS = [
  "mascot.nudge.1",
  "mascot.nudge.2",
  "mascot.nudge.3",
  "mascot.nudge.4",
] as const;

const INITIAL_DELAY_MS = 1200;
const VISIBLE_MS = 4200;
const QUIET_MS = 3200;

export function MascotNudge({
  messages,
  active,
}: {
  readonly messages: MessageDict;
  readonly active: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  const attachCycle = useCallback((el: HTMLSpanElement | null) => {
    if (!el) return;
    let timer = 0;
    const scheduleShow = (delay: number): void => {
      timer = window.setTimeout(() => {
        setVisible(true);
        timer = window.setTimeout(() => {
          setVisible(false);
          timer = window.setTimeout(() => {
            setIndex((prev) => (prev + 1) % NUDGE_KEYS.length);
            scheduleShow(0);
          }, QUIET_MS);
        }, VISIBLE_MS);
      }, delay);
    };
    scheduleShow(INITIAL_DELAY_MS);
    return () => {
      window.clearTimeout(timer);
      setVisible(false);
    };
  }, []);

  if (!active) return null;
  const key = NUDGE_KEYS[index] ?? NUDGE_KEYS[0];

  return (
    <span
      ref={attachCycle}
      aria-hidden="true"
      className={`pointer-events-none absolute right-2 bottom-full mb-1.5 rounded-full border border-[var(--lab-line)] bg-[var(--lab-surface)]/95 px-2.5 py-1 font-mono text-[10px] tracking-tight whitespace-nowrap text-[var(--lab-muted)] shadow-[0_4px_14px_rgba(17,17,16,0.08)] backdrop-blur-xs transition-all duration-300 ease-out group-hover:border-[var(--lab-line-strong)] group-hover:text-[var(--lab-ink)] lg:right-3 lg:mb-2 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
      }`}
    >
      {t(messages, key)}
      <span className="absolute right-4 -bottom-[4px] h-2 w-2 rotate-45 border-r border-b border-[var(--lab-line)] bg-[var(--lab-surface)]" />
    </span>
  );
}

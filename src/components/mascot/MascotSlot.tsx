import { useCallback } from "react";
import type { MessageDict } from "../../i18n/types";
import { $mascotMood } from "../../stores/labStore";
import { MascotNudge } from "./MascotNudge";
import { ensureMascotScript, type MascotViewHandle } from "./mascotTargets";

interface MascotSlotProps {
  readonly size: number;
  readonly facing?: "left" | "right";
}

export function MascotTriggerButton(props: {
  readonly ariaLabel: string;
  readonly expanded: boolean;
  readonly hiddenTab: boolean;
  readonly messages: MessageDict;
  readonly nudgeActive: boolean;
  readonly onClick: () => void;
}) {
  return (
    <button
      type="button"
      tabIndex={props.hiddenTab ? -1 : 0}
      onClick={props.onClick}
      aria-expanded={props.expanded}
      aria-label={props.ariaLabel}
      className="group relative flex h-[76px] w-[76px] cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lab-ink)]/25 focus-visible:outline-none lg:h-[112px] lg:w-[112px]"
    >
      <MascotNudge messages={props.messages} active={props.nudgeActive} />
      <span className="block lg:hidden">
        <MascotSlot size={72} />
      </span>
    </button>
  );
}

export function MascotBubbleTail() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="14"
      viewBox="0 0 22 14"
      fill="none"
      className="pointer-events-none absolute right-6 -bottom-[12px] drop-shadow-[0_3px_4px_rgba(17,17,16,0.06)]"
    >
      <path d="M1 0C3.5 6.5 9.5 11.5 19.5 13C15.5 8.5 14.5 4.2 16 0Z" fill="var(--lab-surface)" />
      <path
        d="M1 0C3.5 6.5 9.5 11.5 19.5 13C15.5 8.5 14.5 4.2 16 0"
        stroke="var(--lab-line-strong)"
        strokeOpacity="0.8"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MascotSlot({ size, facing = "left" }: MascotSlotProps) {
  const bindSlot = useCallback((container: HTMLDivElement | null) => {
    if (!container) return;
    ensureMascotScript();
    const unsub = $mascotMood.listen((mood) => {
      if (mood === "idle") return;
      const el = container.querySelector<MascotViewHandle>("mascot-view");
      el?.trigger?.(mood);
    });
    return () => {
      unsub();
    };
  }, []);

  return (
    <div
      style={{ width: size, height: size }}
      className="relative shrink-0 drop-shadow-[0_10px_18px_rgba(17,17,16,0.14)] select-none"
      ref={bindSlot}
    >
      <mascot-view
        skin="A-COL-013"
        form="A"
        clip="idle"
        facing={facing}
        interactive="false"
        style={{ width: `${size}px`, height: `${size}px`, display: "block" }}
      />
    </div>
  );
}

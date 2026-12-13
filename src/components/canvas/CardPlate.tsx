import type { KeyboardEvent } from "react";
import type { BenchKind, PlateTheme } from "../../lib/ui/plateInk";
import { ProjectEmblem } from "./emblems";

export function nudgeFromKey(
  ev: KeyboardEvent<HTMLButtonElement>,
  id: string,
  onNudge: (id: string, dx: number, dy: number) => void,
): void {
  if (!ev.shiftKey) return;
  const step = 32;
  if (ev.key === "ArrowLeft") {
    ev.preventDefault();
    onNudge(id, -step, 0);
  } else if (ev.key === "ArrowRight") {
    ev.preventDefault();
    onNudge(id, step, 0);
  } else if (ev.key === "ArrowUp") {
    ev.preventDefault();
    onNudge(id, 0, -step);
  } else if (ev.key === "ArrowDown") {
    ev.preventDefault();
    onNudge(id, 0, step);
  }
}

export function CardPlate({
  kind,
  theme,
  minimized,
}: {
  readonly kind: BenchKind;
  readonly theme: PlateTheme;
  readonly minimized: boolean;
}) {
  return (
    <div
      style={{ backgroundColor: theme.plate, color: theme.ink }}
      className={`relative flex shrink-0 items-center justify-center overflow-hidden ${
        minimized
          ? "h-[84px] w-full border-b border-[#111110]/12 lg:h-full lg:w-[74px] lg:border-r lg:border-b-0"
          : "h-[84px] w-full border-b border-[#111110]/12"
      }`}
    >
      <span className={minimized ? "hidden lg:flex" : "hidden"}>
        <ProjectEmblem kind={kind} compact={true} />
      </span>
      <span
        className={
          minimized
            ? "flex h-full w-full items-center justify-center lg:hidden"
            : "flex h-full w-full items-center justify-center"
        }
      >
        <ProjectEmblem kind={kind} compact={false} />
      </span>
      <span
        style={{ color: theme.ink }}
        className={`absolute top-1.5 right-2 font-mono text-[9px] font-semibold tracking-wider uppercase ${
          minimized ? "lg:hidden" : ""
        }`}
      >
        {theme.badge}
      </span>
    </div>
  );
}

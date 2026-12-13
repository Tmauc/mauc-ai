import type { DietOption, WeddiTheme } from "./weddiData";

interface WeddiHostCockpitProps {
  readonly theme: WeddiTheme;
  readonly attending: boolean;
  readonly diet: DietOption;
}

export function WeddiHostCockpit({ theme, attending, diet }: WeddiHostCockpitProps) {
  const confirmed = 112 + (attending ? 1 : 0);
  const classicCount = 74 + (attending && diet === "classic" ? 1 : 0);
  const veggieCount = 28 + (attending && diet === "veggie" ? 1 : 0);
  const gfCount = 10 + (attending && diet === "gf" ? 1 : 0);

  return (
    <div className="space-y-3 bg-[var(--lab-surface)] p-4 font-mono text-xs">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-[var(--lab-ink)]">
          camille-hugo.weddi.events
        </span>
        <span className="rounded bg-[#ecfdf5] px-2 py-0.5 text-[10px] font-semibold text-[#046c42]">
          TLS 1.3 · LIVE
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-md border border-[var(--lab-line)] bg-[var(--lab-bg)] p-2">
          <div className="text-base font-bold text-[var(--lab-ink)]">{confirmed}/128</div>
          <div className="text-[9px] text-[var(--lab-muted)] uppercase">Confirmed</div>
        </div>
        <div className="rounded-md border border-[var(--lab-line)] bg-[var(--lab-bg)] p-2">
          <div className="text-base font-bold text-[var(--lab-ink)]">{theme.label}</div>
          <div className="text-[9px] text-[var(--lab-muted)] uppercase">Theme</div>
        </div>
        <div className="rounded-md border border-[var(--lab-line)] bg-[var(--lab-bg)] p-2">
          <div className="text-base font-bold text-[var(--lab-ink)]">
            {attending ? diet.toUpperCase() : "DECLINED"}
          </div>
          <div className="text-[9px] text-[var(--lab-muted)] uppercase">Your RSVP</div>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-[10px] text-[var(--lab-muted)]">
          <span>Classic {classicCount}</span>
          <span>Veggie {veggieCount}</span>
          <span>GF {gfCount}</span>
        </div>
        <div className="flex h-2 overflow-hidden rounded-full bg-black/10">
          <div
            style={{ width: `${(classicCount / confirmed) * 100}%`, backgroundColor: "#6b2d3e" }}
          />
          <div
            style={{ width: `${(veggieCount / confirmed) * 100}%`, backgroundColor: "#00a95c" }}
          />
          <div style={{ width: `${(gfCount / confirmed) * 100}%`, backgroundColor: "#ff6b35" }} />
        </div>
      </div>
    </div>
  );
}

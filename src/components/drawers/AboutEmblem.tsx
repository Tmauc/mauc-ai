import { STUDIO_SWATCHES } from "./aboutData";

export function AboutEmblem() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full items-center justify-between gap-3 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2.5"
    >
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-[5px] bg-[#ffe14d] font-mono text-xs font-bold text-[#111110] shadow-[2px_2px_0_#ff6b35]">
          TM
        </span>
        <div className="font-mono leading-tight">
          <div className="text-[11px] font-semibold text-white">@Tmauc · mauc.ai</div>
          <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-[#d4d4cc]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00a95c]" />
            <span>Tech Lead @ Nalo · Paris</span>
          </div>
        </div>
      </div>

      <div className="hidden items-center gap-1 sm:flex">
        {STUDIO_SWATCHES.map((swatch) => (
          <span
            key={swatch.label}
            style={{ backgroundColor: swatch.color, color: swatch.ink }}
            className="rounded-[3px] px-1.5 py-0.5 font-mono text-[9px] font-bold"
          >
            {swatch.label}
          </span>
        ))}
      </div>
    </div>
  );
}

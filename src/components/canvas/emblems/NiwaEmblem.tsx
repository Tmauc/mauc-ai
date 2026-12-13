const LEDS = Array.from({ length: 12 }, (_, idx) => idx);

export function NiwaEmblem({ compact }: { readonly compact: boolean }) {
  if (compact) {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-10 w-10" fill="none">
        <circle cx="24" cy="24" r="18" stroke="#111110" strokeWidth="1.5" opacity="0.45" />
        <circle cx="24" cy="24" r="11" stroke="#111110" strokeWidth="1.5" opacity="0.75" />
        <circle cx="24" cy="24" r="4" fill="#111110" />
      </svg>
    );
  }
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center">
      <div className="flex items-center gap-3 rounded-[7px] border border-[#111110]/35 bg-[#131815] px-3 py-2 text-[#e8f5ee] shadow-[3px_3px_0_rgba(17,17,16,0.3)] transition-transform duration-200 group-hover:-translate-y-0.5">
        <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none">
          <circle
            cx="20"
            cy="20"
            r="17"
            stroke="#00a95c"
            strokeWidth="1.3"
            opacity="0.4"
            className="lab-sonar-ping"
          />
          <circle cx="20" cy="20" r="11" stroke="#00a95c" strokeWidth="1.4" opacity="0.75" />
          <circle cx="20" cy="20" r="3" fill="#4ade80" />
          <line x1="20" y1="20" x2="31" y2="11" stroke="#4ade80" strokeWidth="1.6" />
        </svg>

        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[8.5px] font-semibold">
            <span className="text-[#4ade80]">K001-12</span>
            <span className="rounded bg-[#00a95c] px-1 text-[7.5px] font-bold text-[#111110]">
              PASS
            </span>
          </div>
          <div className="grid grid-cols-6 gap-1">
            {LEDS.map((i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full ${i === 11 ? "bg-[#ffe14d]" : "bg-[#4ade80]"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

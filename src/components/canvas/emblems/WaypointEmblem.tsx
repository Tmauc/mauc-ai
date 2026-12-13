export function WaypointEmblem({ compact }: { readonly compact: boolean }) {
  if (compact) {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-10 w-10" fill="none">
        <line x1="12" y1="24" x2="36" y2="24" stroke="#ffffff" strokeWidth="2" />
        <rect x="8" y="18" width="12" height="12" rx="2" fill="#ffffff" />
        <rect x="28" y="18" width="12" height="12" rx="2" fill="#ffe14d" />
      </svg>
    );
  }
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center gap-1.5">
      <span className="lab-qdq-left rounded-[5px] border border-white/30 bg-white/15 px-2.5 py-1.5 font-mono text-[9.5px] font-semibold text-white">
        IN
      </span>
      <span className="font-mono text-xs text-white/75">→</span>
      <span className="rounded-[5px] border border-[#111110] bg-[#ffe14d] px-2.5 py-1.5 font-mono text-[9.5px] font-bold text-[#111110] shadow-[2px_3px_0_#111110] transition-transform duration-200 group-hover:-translate-y-0.5">
        GUARD
      </span>
      <span className="font-mono text-xs text-white/75">→</span>
      <span className="lab-qdq-right rounded-[5px] border border-[#111110]/25 bg-white px-2.5 py-1.5 font-mono text-[9.5px] font-semibold text-[#2e4fa8] shadow-[2px_2px_0_rgba(17,17,16,0.25)]">
        OUT
      </span>
    </div>
  );
}

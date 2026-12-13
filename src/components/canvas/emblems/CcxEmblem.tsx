export function CcxEmblem({ compact }: { readonly compact: boolean }) {
  if (compact) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex items-center gap-0.5 font-mono text-base font-bold text-[#ffe14d]"
      >
        <span>&gt;_</span>
        <span className="inline-block h-4 w-2 bg-[#ffe14d]" />
      </span>
    );
  }
  return (
    <div aria-hidden="true" className="relative flex h-full w-full items-center justify-center">
      <div className="w-[186px] rounded-[6px] border border-white/15 bg-[#242420] p-2 shadow-[3px_3px_0_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:-translate-y-0.5">
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b35]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffe14d]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#00a95c]" />
          </div>
          <span className="font-mono text-[8px] text-[#b8b8b0]">-85% tok</span>
        </div>
        <div className="mt-1.5 flex items-center gap-1 font-mono text-[10px] font-semibold text-[#ffe14d]">
          <span>❯ ccx handoff</span>
          <span className="lab-cursor-blink inline-block h-3 w-1.5 bg-[#ffe14d]" />
        </div>
        <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-white/10">
          <span className="w-[24%] bg-[#ffe14d]" />
          <span className="w-[18%] bg-[#00a95c]" />
          <span className="w-[20%] bg-[#5e7ce2]/50 transition-all duration-300 group-hover:w-[6%]" />
        </div>
      </div>
    </div>
  );
}

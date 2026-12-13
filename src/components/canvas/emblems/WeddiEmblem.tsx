export function WeddiEmblem({ compact }: { readonly compact: boolean }) {
  if (compact) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#f4ede4]/35 bg-[#4a1b28] font-serif text-xl text-[#f4ede4] italic shadow-[2px_2px_0_rgba(17,17,16,0.35)]"
      >
        W
      </span>
    );
  }
  return (
    <div aria-hidden="true" className="relative flex h-full w-full items-center justify-center">
      <div className="lab-qdq-right absolute translate-x-6 translate-y-1 rotate-[7deg] rounded-[4px] border border-[#6b2d3e]/35 bg-[#e9dcc9] px-3 py-2 shadow-[2px_3px_0_rgba(17,17,16,0.28)]">
        <div className="h-1 w-10 rounded-full bg-[#6b2d3e]/35" />
        <div className="mt-1.5 h-1 w-7 rounded-full bg-[#6b2d3e]/25" />
        <div className="mt-2 inline-block rounded-full bg-[#6b2d3e] px-1.5 py-0.5 font-mono text-[6.5px] font-semibold text-[#f4ede4]">
          RSVP ✓
        </div>
      </div>

      <div className="lab-qdq-left relative z-10 -translate-x-4 -rotate-[4deg] rounded-[4px] border border-[#6b2d3e]/40 bg-[#faf5ee] px-3.5 py-2 text-center shadow-[3px_3px_0_rgba(17,17,16,0.32)]">
        <div className="font-mono text-[6.5px] tracking-[0.18em] text-[#6b2d3e]/75 uppercase">
          19 · 09 · 26
        </div>
        <div className="mt-0.5 font-serif text-[13px] leading-none text-[#6b2d3e] italic">
          C &amp; H
        </div>
        <span className="absolute -right-2 -bottom-2 inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#f4ede4] bg-[#6b2d3e] font-serif text-[10px] text-[#f4ede4] italic shadow-sm">
          W
        </span>
      </div>
    </div>
  );
}

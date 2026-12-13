export function QdqEmblem({ compact }: { readonly compact: boolean }) {
  if (compact) {
    return (
      <img
        src="/brand/qui-dit-quoi.svg"
        alt=""
        aria-hidden="true"
        width={38}
        height={38}
        className="h-9 w-9 rounded-lg border border-white/80 shadow-[2px_2px_0_#111110]"
      />
    );
  }
  return (
    <div aria-hidden="true" className="relative flex h-full w-full items-center justify-center">
      <div className="lab-qdq-left flex h-[48px] w-[52px] translate-x-2 -rotate-[10deg] flex-col justify-between rounded-[6px] border border-[#111110]/30 bg-[#ff3d8b] p-2 shadow-[2px_2px_0_rgba(17,17,16,0.3)]">
        <span className="h-1 w-5 rounded-full bg-white/85" />
        <div className="space-y-1">
          <span className="block h-1 w-full rounded-full bg-white/55" />
          <span className="block h-1 w-6 rounded-full bg-white/55" />
        </div>
      </div>

      <img
        src="/brand/qui-dit-quoi.svg"
        alt=""
        width={48}
        height={48}
        className="relative z-10 h-12 w-12 rounded-xl border-2 border-white shadow-[2px_3px_0_#111110] transition-transform duration-200 group-hover:-translate-y-0.5"
      />

      <div className="lab-qdq-right flex h-[48px] w-[52px] -translate-x-2 rotate-[10deg] flex-col justify-between rounded-[6px] border border-[#111110]/30 bg-[#c6f432] p-2 shadow-[2px_2px_0_rgba(17,17,16,0.3)]">
        <span className="h-1 w-5 rounded-full bg-[#111110]/80" />
        <div className="space-y-1">
          <span className="block h-1 w-full rounded-full bg-[#111110]/45" />
          <span className="block h-1 w-6 rounded-full bg-[#111110]/45" />
        </div>
      </div>
    </div>
  );
}

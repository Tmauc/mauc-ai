export function PrismoEmblem({ compact }: { readonly compact: boolean }) {
  if (compact) {
    return (
      <img
        src="/cards/calico.webp"
        alt=""
        aria-hidden="true"
        width={42}
        height={58}
        className="h-[54px] w-[39px] rounded-[4px] border border-[#111110]/25 object-cover shadow-[2px_2px_0_rgba(17,17,16,0.28)]"
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-end justify-center overflow-visible"
    >
      <img
        src="/cards/kintsugi.webp"
        alt=""
        width={48}
        height={67}
        className="lab-fan-left absolute bottom-1 h-[68px] w-[49px] rounded-[4px] border border-[#111110]/30 object-cover shadow-[2px_2px_0_rgba(17,17,16,0.25)]"
      />
      <img
        src="/cards/yokai-flame.webp"
        alt=""
        width={48}
        height={67}
        className="lab-fan-right absolute bottom-1 h-[68px] w-[49px] rounded-[4px] border border-[#111110]/30 object-cover shadow-[2px_2px_0_rgba(17,17,16,0.25)]"
      />
      <img
        src="/cards/calico.webp"
        alt=""
        width={52}
        height={72}
        className="lab-fan-center relative z-10 -mb-1 h-[74px] w-[53px] rounded-[4px] border border-[#111110]/35 object-cover shadow-[2px_3px_0_rgba(17,17,16,0.3)]"
      />
    </div>
  );
}

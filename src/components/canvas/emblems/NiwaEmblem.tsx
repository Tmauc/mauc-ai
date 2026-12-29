export function NiwaEmblem({ compact }: { readonly compact: boolean }) {
  if (compact) {
    return (
      <img
        src="/niwa/niwa.webp"
        alt=""
        aria-hidden="true"
        width={223}
        height={240}
        className="h-[56px] w-auto"
      />
    );
  }
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center">
      <img
        src="/niwa/screen.webp"
        alt=""
        width={843}
        height={431}
        className="h-[74px] w-auto max-w-none transition-transform duration-200 group-hover:-translate-y-0.5 [.home-tile_&]:h-[104px]"
      />
    </div>
  );
}

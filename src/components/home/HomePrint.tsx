import { HOME_NEEDS, type HomeInk } from "./homeNeeds";

/** Four sheets of ink. Striking a need slides its sheet away and the others close the gap. */
export function HomePrint({ wanted }: { readonly wanted: ReadonlySet<HomeInk> }) {
  return (
    <div aria-hidden="true" className="home-print">
      {HOME_NEEDS.map(({ ink }) => (
        <span key={ink} data-ink={ink} data-off={!wanted.has(ink)} className="home-sheet" />
      ))}
    </div>
  );
}

import { HOME_INKS, HOME_NEEDS, type HomeNeedId } from "./homeNeeds";

/** Four sheets of ink. Striking a need slides its sheet away and the others close the gap. */
export function HomePrint({ wanted }: { readonly wanted: ReadonlySet<HomeNeedId> }) {
  return (
    <div aria-hidden="true" className="home-print">
      {HOME_NEEDS.map((need) => (
        <span
          key={need}
          data-ink={HOME_INKS[need]}
          data-off={!wanted.has(need)}
          className="home-sheet"
        />
      ))}
    </div>
  );
}

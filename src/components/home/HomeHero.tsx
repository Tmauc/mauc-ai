import { Fragment, useState, type PointerEvent } from "react";
import { localizedPath } from "../../i18n/registry";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import { buildBriefHref, HOME_NEEDS, type HomeInk } from "./homeNeeds";
import { HomePrint } from "./HomePrint";

interface HomeHeroProps {
  readonly locale: Locale;
  readonly messages: MessageDict;
}

function shiftSheets(ev: PointerEvent<HTMLElement>): void {
  if (ev.pointerType !== "mouse") return;
  const { left, width } = ev.currentTarget.getBoundingClientRect();
  const shift = (ev.clientX - left) / width - 0.5;
  ev.currentTarget.style.setProperty("--shift-x", shift.toFixed(3));
}

export function HomeHero({ locale, messages }: HomeHeroProps) {
  const [wanted, setWanted] = useState<ReadonlySet<HomeInk>>(
    () => new Set(HOME_NEEDS.map((need) => need.ink)),
  );
  const empty = wanted.size === 0;

  const toggle = (ink: HomeInk): void => {
    setWanted((prev) => {
      const next = new Set(prev);
      if (!next.delete(ink)) next.add(ink);
      return next;
    });
  };

  return (
    <section aria-labelledby="home-hero-heading" className="home-hero" onPointerMove={shiftSheets}>
      <div className="home-wrap home-hero-copy">
        <h1 id="home-hero-heading" className="home-sentence">
          {t(messages, "home.need.lead")}{" "}
          {HOME_NEEDS.map(({ id, ink }) => (
            <Fragment key={ink}>
              <span className="home-need-unit">
                <button
                  type="button"
                  data-ink={ink}
                  aria-pressed={wanted.has(ink)}
                  aria-describedby="home-need-hint"
                  onClick={() => {
                    toggle(ink);
                  }}
                  className="home-need"
                >
                  {t(messages, `home.need.${id}`)}
                </button>
                {t(messages, id === 4 ? "home.need.tail" : `home.need.after.${id}`)}
              </span>{" "}
            </Fragment>
          ))}
        </h1>

        <div className="home-hero-aside">
          <p id="home-need-hint" className="home-hint">
            {t(messages, "home.need.hint")}
          </p>
          <p className="home-body" aria-live="polite">
            {t(messages, empty ? "home.need.none" : "home.heroLead")}
          </p>
          <div className="home-actions">
            <a
              href={empty ? localizedPath(locale, "lab") : buildBriefHref(messages, locale, wanted)}
              className="home-button"
            >
              {t(messages, empty ? "home.ctaLab" : "home.ctaPrimary")}
            </a>
            {empty ? null : (
              <a href={localizedPath(locale, "lab")} className="home-link">
                {t(messages, "home.ctaLab")}
              </a>
            )}
            <a href={localizedPath(locale, "cv")} className="home-link">
              {t(messages, "home.ctaCv")}
            </a>
          </div>
        </div>
      </div>
      <HomePrint wanted={wanted} />
    </section>
  );
}

import { useState, type CSSProperties, type PointerEvent } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import { SITE_LOOKS } from "./SiteLooks";
import { measureName, SITE_KINDS, type SiteKind } from "./siteKinds";

type StageStyle = CSSProperties & { readonly "--name-length": number };

function trackPointer(ev: PointerEvent<HTMLElement>): void {
  const box = ev.currentTarget.getBoundingClientRect();
  const style = ev.currentTarget.style;
  style.setProperty("--x", ((ev.clientX - box.left) / box.width).toFixed(4));
  style.setProperty("--y", ((ev.clientY - box.top) / box.height).toFixed(4));
}

/** A finger is captured by the first element it touches: let it go so it can cross the letters. */
function startTouch(ev: PointerEvent<HTMLElement>): void {
  trackPointer(ev);
  if (ev.target instanceof Element && ev.target.hasPointerCapture(ev.pointerId)) {
    ev.target.releasePointerCapture(ev.pointerId);
  }
}

export function HomeSite({ messages }: { readonly messages: MessageDict }) {
  const sample = t(messages, "home.site.name.value");
  const [typed, setTyped] = useState(sample);
  const [kind, setKind] = useState<SiteKind>("gelato");
  const name = typed.trim() || sample;
  const stageStyle: StageStyle = { "--name-length": measureName(name) };

  return (
    <div className="site-maker">
      <div className="home-wrap site-form">
        <label className="site-field">
          <span>{t(messages, "home.site.name.label")}</span>
          <input
            type="text"
            value={typed}
            maxLength={22}
            placeholder={sample}
            autoComplete="off"
            spellCheck={false}
            onChange={(ev) => {
              setTyped(ev.target.value);
            }}
          />
        </label>
        <fieldset className="site-kinds">
          <legend>{t(messages, "home.site.legend")}</legend>
          {SITE_KINDS.map((option) => (
            <label key={option} className="home-choice">
              <input
                type="radio"
                name="site-kind"
                value={option}
                checked={kind === option}
                onChange={() => {
                  setKind(option);
                }}
              />
              <span>{t(messages, `home.site.kind.${option}`)}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div
        className="site-stage"
        style={stageStyle}
        onPointerDown={startTouch}
        onPointerMove={trackPointer}
      >
        {(() => {
          const Look = SITE_LOOKS[kind];
          return (
            <div key={kind} data-look={kind} data-on="true" className="site-look">
              <Look
                name={name}
                line={t(messages, `home.site.${kind}.line`)}
                note={t(messages, `home.site.${kind}.note`)}
              />
            </div>
          );
        })()}
      </div>
    </div>
  );
}

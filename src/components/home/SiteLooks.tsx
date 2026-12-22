import type { PointerEvent, ReactNode } from "react";
import { ArchLook, type LookProps } from "./ArchLook";
import type { SiteKind } from "./siteKinds";

function squash(ev: PointerEvent<HTMLElement>): void {
  ev.currentTarget.dataset.squashed = String(ev.type === "pointerenter");
}

function GelatoLook({ name, line, note }: LookProps) {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 560 760" className="gelato-cone">
        <path d="M118 452h324L280 760Z" fill="#e39a45" />
        <path d="M118 452h324l-26 50H144Z" fill="#b96f22" />
        <circle className="gelato-scoop" cx="280" cy="150" r="132" fill="#fff1b8" />
        <circle className="gelato-scoop" cx="280" cy="286" r="160" fill="#bfe08a" />
        <path
          className="gelato-scoop"
          d="M94 414a186 150 0 0 1 372 0c14 54-50 62-54 22-4-24-38-22-38 4 0 62-62 62-62 4 0-28-44-28-44 0 0 34-50 34-50 0 0-26-38-26-42-2-8 48-94 36-82-28Z"
          fill="#e5285f"
        />
      </svg>
      <p className="look-name gelato-name" aria-label={name} role="img">
        {Array.from(name).map((char, idx) => (
          // Letters have no identity of their own: position is the right key.
          <span
            key={idx}
            style={{ animationDelay: `${idx * 45}ms` }}
            onPointerEnter={squash}
            onPointerLeave={squash}
          >
            {char === " " ? "\u00a0" : char}
          </span>
        ))}
      </p>
      <div className="gelato-copy">
        <p className="look-line">{line}</p>
        <p>{note}</p>
      </div>
    </>
  );
}

function RestaurantText({ name, line, note }: LookProps) {
  return (
    <div className="restaurant-text">
      <p className="look-name restaurant-name">{name}</p>
      <p className="look-line">{line}</p>
      <p>{note}</p>
    </div>
  );
}

function RestaurantLook(props: LookProps) {
  return (
    <>
      <RestaurantText {...props} />
      <div aria-hidden="true" className="restaurant-lit">
        <svg viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice">
          <circle cx="250" cy="150" r="190" fill="#fffaf0" />
          <circle cx="250" cy="150" r="132" fill="#f0c33c" />
          <circle cx="250" cy="150" r="112" fill="#f7dc7a" />
          <path
            d="M250 38v224M138 150h224M171 71l158 158M329 71L171 229"
            stroke="#f0c33c"
            strokeWidth="9"
          />
          <circle cx="1180" cy="500" r="230" fill="#fffaf0" />
          <circle cx="1180" cy="500" r="166" fill="#e4573d" />
          <g fill="#4f6b2c">
            <circle cx="1120" cy="450" r="34" />
            <circle cx="1216" cy="430" r="28" />
            <circle cx="1236" cy="540" r="36" />
            <circle cx="1140" cy="566" r="26" />
            <circle cx="520" cy="560" r="30" />
            <circle cx="586" cy="590" r="24" />
            <circle cx="960" cy="70" r="28" />
          </g>
          <circle cx="760" cy="640" r="96" fill="#8f1230" />
          <circle cx="1330" cy="110" r="86" fill="#fffaf0" />
          <circle cx="1330" cy="110" r="66" fill="#8f1230" />
        </svg>
        <RestaurantText {...props} />
      </div>
    </>
  );
}

export const SITE_LOOKS: Readonly<Record<SiteKind, (props: LookProps) => ReactNode>> = {
  architect: ArchLook,
  gelato: GelatoLook,
  restaurant: RestaurantLook,
};

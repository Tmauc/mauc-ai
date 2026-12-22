export interface LookProps {
  readonly name: string;
  readonly line: string;
  readonly note: string;
}

function ArchElevation({ blueprint }: { readonly blueprint: boolean }) {
  const stroke = blueprint ? "#cfe3ff" : "none";
  return (
    <svg viewBox="0 0 920 560" aria-hidden="true" className="arch-svg">
      <path
        d="M110 500V210h420v290H110Zm420 0V120h290v380H530Z"
        fill={blueprint ? "none" : "#e5d9c5"}
        stroke={stroke}
        strokeWidth="2"
      />
      <path
        d="M530 120h290v38H530Z"
        fill={blueprint ? "rgb(207 227 255 / 0.12)" : "#d94e2a"}
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path
        d="M170 500V350a80 80 0 0 1 160 0v150Zm210 0V350a55 55 0 0 1 110 0v150Z"
        fill={blueprint ? "none" : "#1c1b19"}
        stroke={stroke}
        strokeWidth="2"
      />
      <rect
        x="585"
        y="210"
        width="180"
        height="135"
        fill={blueprint ? "rgb(207 227 255 / 0.08)" : "#1c1b19"}
        stroke={stroke}
        strokeWidth="2"
      />
      <path
        d="M70 500h790"
        stroke={blueprint ? "#ffffff" : "#1c1b19"}
        strokeWidth={blueprint ? "2" : "3"}
      />
      {blueprint ? (
        <g stroke="#8fc0ff" strokeWidth="1.2" fill="none" strokeDasharray="5 5">
          <path d="M110 170h710M110 156v28M530 96v34M820 96v88M250 250v250" />
          <circle cx="250" cy="350" r="80" />
          <circle cx="435" cy="350" r="55" />
          <text x="305" y="162" fill="#cfe3ff" stroke="none" fontSize="16" fontFamily="monospace">
            14.80 m
          </text>
          <text x="648" y="108" fill="#cfe3ff" stroke="none" fontSize="16" fontFamily="monospace">
            H 9.20
          </text>
        </g>
      ) : null}
    </svg>
  );
}

export function ArchLook({ name, line, note }: LookProps) {
  return (
    <>
      <div className="arch-layer arch-stone">
        <ArchElevation blueprint={false} />
        <p className="look-name arch-name">{name}</p>
        <div className="arch-copy">
          <p className="look-line">{line}</p>
          <p>{note}</p>
        </div>
      </div>
      <div aria-hidden="true" className="arch-layer arch-blueprint">
        <ArchElevation blueprint={true} />
        <p className="look-name arch-name">{name}</p>
        <div className="arch-copy">
          <p className="look-line">{line}</p>
          <p>{note}</p>
        </div>
      </div>
      <span aria-hidden="true" className="arch-rule" />
    </>
  );
}

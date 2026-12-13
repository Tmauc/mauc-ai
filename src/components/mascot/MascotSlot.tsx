import { $mascotMood } from "../../stores/labStore";

interface MascotElement extends HTMLElement {
  trigger?: (name: string) => void;
}

let mascotScriptLoaded = false;

function ensureMascotLoaded(): void {
  if (mascotScriptLoaded || typeof document === "undefined") return;
  mascotScriptLoaded = true;
  const script = document.createElement("script");
  script.type = "module";
  script.src = "/mascot/mascot.js";
  document.head.appendChild(script);
}

interface MascotSlotProps {
  readonly size: number;
  readonly facing?: "left" | "right";
}

export function MascotSlot({ size, facing = "right" }: MascotSlotProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className="relative shrink-0 select-none"
      ref={(container) => {
        if (!container) return;
        ensureMascotLoaded();
        const unsub = $mascotMood.listen((mood) => {
          if (mood === "idle") return;
          const el = container.querySelector<MascotElement>("mascot-view");
          el?.trigger?.(mood);
        });
        return () => {
          unsub();
        };
      }}
    >
      <mascot-view
        skin="A-COL-013"
        form="A"
        clip="idle"
        facing={facing}
        interactive="false"
        style={{ width: `${size}px`, height: `${size}px`, display: "block" }}
      />
    </div>
  );
}

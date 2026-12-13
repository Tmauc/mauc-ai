import type { BenchKind } from "../../../lib/ui/plateInk";
import { CcxEmblem } from "./CcxEmblem";
import { NiwaEmblem } from "./NiwaEmblem";
import { PrismoEmblem } from "./PrismoEmblem";
import { QdqEmblem } from "./QdqEmblem";
import { WaypointEmblem } from "./WaypointEmblem";
import { WeddiEmblem } from "./WeddiEmblem";

export function ProjectEmblem({
  kind,
  compact = false,
}: {
  readonly kind: BenchKind;
  readonly compact?: boolean;
}) {
  switch (kind) {
    case "prismo":
      return <PrismoEmblem compact={compact} />;
    case "ccx":
      return <CcxEmblem compact={compact} />;
    case "niwa":
      return <NiwaEmblem compact={compact} />;
    case "waypoint":
      return <WaypointEmblem compact={compact} />;
    case "weddi":
      return <WeddiEmblem compact={compact} />;
    case "qui-dit-quoi":
      return <QdqEmblem compact={compact} />;
    default:
      return (
        <span
          aria-hidden="true"
          className="inline-block h-5 w-5 rounded-[2px] border-2 border-current opacity-60"
        />
      );
  }
}

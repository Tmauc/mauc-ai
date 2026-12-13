import type { MessageDict } from "../../i18n/types";
import type { BenchKind } from "../../lib/db/seedData";
import { CcxBench } from "./CcxBench";
import { NiwaBench } from "./NiwaBench";
import { PackguardBench } from "./PackguardBench";
import { PrismoBench } from "./PrismoBench";
import { QuiDitQuoiBench } from "./QuiDitQuoiBench";
import { WaypointBench } from "./WaypointBench";
import { WeddiBench } from "./WeddiBench";

interface BenchRouterProps {
  readonly kind: BenchKind;
  readonly messages: MessageDict;
}

export function BenchRouter({ kind, messages }: BenchRouterProps) {
  switch (kind) {
    case "prismo":
      return <PrismoBench messages={messages} />;
    case "ccx":
      return <CcxBench messages={messages} />;
    case "niwa":
      return <NiwaBench messages={messages} />;
    case "waypoint":
      return <WaypointBench messages={messages} />;
    case "weddi":
      return <WeddiBench messages={messages} />;
    case "qui-dit-quoi":
      return <QuiDitQuoiBench messages={messages} />;
    case "packguard":
      return <PackguardBench messages={messages} />;
    case "none":
      return null;
  }
}

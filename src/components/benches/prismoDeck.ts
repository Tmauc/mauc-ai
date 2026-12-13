import type { Rarity } from "@prismojs/react";

export interface NekoCardSpec {
  readonly id: string;
  readonly label: string;
  readonly code: string;
  readonly src: string;
  readonly accent: string;
  readonly defaultRarity: Rarity;
}

export const NEKO_DECK: readonly NekoCardSpec[] = [
  {
    id: "calico",
    label: "Calico",
    code: "A-COL-013",
    src: "/cards/calico.webp",
    accent: "#c85a17",
    defaultRarity: "rare holo",
  },
  {
    id: "kintsugi",
    label: "Kintsugi",
    code: "A-MAT-003",
    src: "/cards/kintsugi.webp",
    accent: "#cfa349",
    defaultRarity: "rare secret",
  },
  {
    id: "yokai-flame",
    label: "Yokai",
    code: "A-ETH-003",
    src: "/cards/yokai-flame.webp",
    accent: "#59c3f0",
    defaultRarity: "radiant",
  },
  {
    id: "opal",
    label: "Opal",
    code: "A-HYB-002",
    src: "/cards/opal.webp",
    accent: "#5e7ce2",
    defaultRarity: "rare rainbow",
  },
  {
    id: "moonlight",
    label: "Moonlight",
    code: "A-ETH-005",
    src: "/cards/moonlight.webp",
    accent: "#9db4c8",
    defaultRarity: "rare holo galaxy",
  },
  {
    id: "obsidian",
    label: "Obsidian",
    code: "A-HYB-003",
    src: "/cards/obsidian.webp",
    accent: "#3f3f46",
    defaultRarity: "rare holo v",
  },
];

export const PRISMO_PRESETS: readonly { readonly id: Rarity; readonly label: string }[] = [
  { id: "rare holo", label: "holo" },
  { id: "rare holo galaxy", label: "galaxy" },
  { id: "rare rainbow", label: "rainbow" },
  { id: "rare secret", label: "gold" },
  { id: "radiant", label: "radiant" },
  { id: "rare holo v", label: "holo v" },
];

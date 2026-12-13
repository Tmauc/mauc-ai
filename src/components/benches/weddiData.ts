export interface WeddiTheme {
  readonly id: string;
  readonly label: string;
  readonly bg: string;
  readonly ink: string;
  readonly muted: string;
  readonly border: string;
  readonly btnBg: string;
  readonly btnInk: string;
}

export type DietOption = "classic" | "veggie" | "gf";

export const WEDDI_THEMES: readonly WeddiTheme[] = [
  {
    id: "bordeaux",
    label: "Bordeaux",
    bg: "#f4ede4",
    ink: "#6b2d3e",
    muted: "#734250",
    border: "rgba(107, 45, 62, 0.28)",
    btnBg: "#6b2d3e",
    btnInk: "#ffffff",
  },
  {
    id: "oliviers",
    label: "Oliviers",
    bg: "#f1f4ec",
    ink: "#23452d",
    muted: "#395943",
    border: "rgba(35, 69, 45, 0.28)",
    btnBg: "#23452d",
    btnInk: "#ffffff",
  },
  {
    id: "minuit",
    label: "Minuit",
    bg: "#181d2b",
    ink: "#f3ead8",
    muted: "#c6bda8",
    border: "rgba(243, 234, 216, 0.28)",
    btnBg: "#f3ead8",
    btnInk: "#181d2b",
  },
];

export const DIET_OPTIONS: readonly { readonly id: DietOption; readonly label: string }[] = [
  { id: "classic", label: "Classic" },
  { id: "veggie", label: "Veggie" },
  { id: "gf", label: "Gluten-free" },
];

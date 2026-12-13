export interface PositionClaim {
  readonly id: string;
  readonly camp: string;
  readonly summary: string;
  readonly sourceRef: string;
  readonly sourceDate: string;
  readonly excerpt: string;
}

export interface CivicTopic {
  readonly id: string;
  readonly label: string;
  readonly positions: readonly [PositionClaim, PositionClaim];
}

export const CIVIC_TOPICS: readonly CivicTopic[] = [
  {
    id: "energy",
    label: "Énergie",
    positions: [
      {
        id: "e-a",
        camp: "Position A",
        summary: "Extend existing nuclear fleet + 6 new EPR2 reactors",
        sourceRef: "Program PDF · p.14",
        sourceDate: "2026-03",
        excerpt: "Maintain baseload capacity with 6 EPR2 builds alongside grid reinforcement.",
      },
      {
        id: "e-b",
        camp: "Position B",
        summary: "Accelerate offshore wind & storage to 60% by 2035",
        sourceRef: "AN Transcript · #412",
        sourceDate: "2026-04",
        excerpt: "Prioritize renewable interconnection and industrial heat electrification.",
      },
    ],
  },
  {
    id: "housing",
    label: "Logement",
    positions: [
      {
        id: "h-a",
        camp: "Position A",
        summary: "Expand municipal social housing quota to 25%",
        sourceRef: "Senate Bill · Art. 9",
        sourceDate: "2026-02",
        excerpt:
          "Strengthen SRU targets in high-pressure metropolitan zones with ring-fenced grants.",
      },
      {
        id: "h-b",
        camp: "Position B",
        summary: "Simplify building permits & incentivize private rentals",
        sourceRef: "Press Briefing · 18:10",
        sourceDate: "2026-05",
        excerpt: "Cut zoning review delays by 50% and tie tax relief to energy-rated builds.",
      },
    ],
  },
  {
    id: "ai",
    label: "IA & Travail",
    positions: [
      {
        id: "a-a",
        camp: "Position A",
        summary: "Mandatory algorithmic audit & EU compute sovereignty",
        sourceRef: "Whitepaper · Sec. 4",
        sourceDate: "2026-04",
        excerpt:
          "Require independent bias audits for public-sector AI and open-weight research clusters.",
      },
      {
        id: "a-b",
        camp: "Position B",
        summary: "Regulatory sandbox for startups + SME automation credit",
        sourceRef: "Economic Plan · p.29",
        sourceDate: "2026-03",
        excerpt:
          "Exempt early-stage labs from redundant reporting while funding workforce reskilling.",
      },
    ],
  },
];

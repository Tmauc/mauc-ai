export interface CvExperience {
  readonly role: string;
  readonly company: string;
  readonly period: string;
  readonly location: string;
  readonly bullets: readonly string[];
}

export interface CvProductItem {
  readonly name: string;
  readonly urlLabel: string;
  readonly href: string;
  readonly stack: string;
  readonly description: string;
}

export interface CvSkillRow {
  readonly category: string;
  readonly items: string;
}

export interface CvContent {
  readonly location: string;
  readonly rolePrimary: string;
  readonly roleSecondary: string;
  readonly summary: string;
  readonly headings: {
    readonly experience: string;
    readonly products: string;
    readonly openSource: string;
    readonly skills: string;
    readonly education: string;
  };
  readonly experiences: readonly CvExperience[];
  readonly products: readonly CvProductItem[];
  readonly openSource: readonly CvProductItem[];
  readonly skills: readonly CvSkillRow[];
  readonly education: {
    readonly degree: string;
    readonly school: string;
    readonly period: string;
    readonly languages: string;
  };
}

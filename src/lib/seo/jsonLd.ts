import { LOCALE_CONFIGS, localizedPath } from "../../i18n/registry";
import type { Locale, SiteSubPath } from "../../i18n/types";
import { CONTACT_MAILTO, GITHUB_URL, LINKEDIN_URL } from "../contact";
import type { ProjectItem } from "../db/projectsRepo";

export function buildPortfolioJsonLd(input: {
  readonly siteUrl: string;
  readonly locale: Locale;
  readonly title: string;
  readonly description: string;
  readonly projects: readonly ProjectItem[];
  readonly subPath?: SiteSubPath;
}): string {
  const origin = input.siteUrl.replace(/\/$/, "");
  const pageUrl = `${origin}${localizedPath(input.locale, input.subPath ?? "")}`;
  const bcp47 = LOCALE_CONFIGS[input.locale].bcp47;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: "mauc.ai | Thomas Mauconduit Lab",
        inLanguage: bcp47,
      },
      {
        "@type": "Person",
        "@id": `${origin}/#person`,
        name: "Thomas Mauconduit",
        alternateName: "Tmauc",
        jobTitle: "Front-end Tech Lead & AI Systems Engineer",
        worksFor: { "@type": "Organization", name: "Nalo" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "EPITECH" },
        address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
        email: CONTACT_MAILTO,
        url: origin,
        sameAs: [GITHUB_URL, LINKEDIN_URL],
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: input.title,
        description: input.description,
        inLanguage: bcp47,
        isPartOf: { "@id": `${origin}/#website` },
        mainEntity: { "@id": `${origin}/#person` },
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#projects`,
        itemListElement: input.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.summary,
            codeRepository: project.githubUrl,
            programmingLanguage: project.stack,
            author: { "@id": `${origin}/#person` },
          },
        })),
      },
    ],
  };

  return JSON.stringify(graph).replace(/</g, "\\u003c");
}

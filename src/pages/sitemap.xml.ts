import type { APIRoute } from "astro";
import { buildAlternateLinks, LOCALES, localizedPath } from "../i18n/registry";
import type { SiteSubPath } from "../i18n/types";
import { normalizeSiteOrigin, readServerEnv } from "../lib/server/env";

const ROUTES: readonly SiteSubPath[] = ["", "lab", "cv", "legal", "privacy"];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = ({ locals, url }) => {
  const origin = normalizeSiteOrigin(readServerEnv(locals).SITE_URL, url.origin);
  const lastmod = new Date().toISOString().slice(0, 10);

  const entries: string[] = [];
  for (const subPath of ROUTES) {
    const alternates = buildAlternateLinks(origin, subPath)
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
      )
      .join("\n");

    for (const locale of LOCALES) {
      const loc = escapeXml(`${origin}${localizedPath(locale, subPath)}`);
      const priority =
        subPath === ""
          ? locale === "en"
            ? "1.0"
            : "0.9"
          : subPath === "lab"
            ? "0.85"
            : subPath === "cv"
              ? "0.8"
              : "0.4";
      entries.push(
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n${alternates}\n  </url>`,
      );
    }
  }

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    ...entries,
    `</urlset>`,
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};

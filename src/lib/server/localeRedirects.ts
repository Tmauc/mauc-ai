import { detectPreferredLocale, LOCALE_COOKIE_NAME, readCookieValue } from "../../i18n/detect";
import {
  DEFAULT_LOCALE,
  homePath,
  isLocale,
  LOCALES,
  localizedPath,
  SITE_SUB_PATHS,
} from "../../i18n/registry";
import type { SiteSubPath } from "../../i18n/types";

export function buildSafeSameOriginUrl(origin: string, rawPath: string, search: string): URL {
  const normalizedPath = `/${rawPath.replace(/^[/\\]+/, "")}`;
  const target = new URL(origin);
  target.pathname = normalizedPath;
  target.search = search;
  return target;
}

function extractSubPath(pathname: string): SiteSubPath {
  return SITE_SUB_PATHS.find((sub) => sub !== "" && pathname.endsWith(`/${sub}`)) ?? "";
}

/** The lab used to be the homepage: links shared as /?project=x must still open the project. */
export function redirectSharedProject(url: URL): Response | null {
  if (!url.searchParams.has("project")) return null;
  const locale = LOCALES.find((code) => homePath(code) === url.pathname);
  if (!locale) return null;
  return Response.redirect(
    buildSafeSameOriginUrl(url.origin, localizedPath(locale, "lab"), url.search),
    301,
  );
}

function switchLocale(url: URL, isHttps: boolean): Response | null {
  const requested = url.searchParams.get("lang");
  if (!isLocale(requested)) return null;
  const clean = new URL(url.origin);
  clean.pathname = localizedPath(requested, extractSubPath(url.pathname));
  const attrs = [
    `${LOCALE_COOKIE_NAME}=${requested}`,
    "Path=/",
    "Max-Age=31536000",
    "SameSite=Lax",
  ];
  if (isHttps) attrs.push("Secure");
  return new Response(null, {
    status: 302,
    headers: { Location: clean.toString(), "Set-Cookie": attrs.join("; ") },
  });
}

export function redirectLocale(request: Request, url: URL, isHttps: boolean): Response | null {
  if (request.method === "GET") {
    const switched = switchLocale(url, isHttps);
    if (switched) return switched;
  }
  if (url.pathname === "/en" || url.pathname.startsWith("/en/")) {
    const rest = url.pathname.slice(3) || "/";
    return Response.redirect(buildSafeSameOriginUrl(url.origin, rest, url.search), 301);
  }
  if (url.pathname !== "/" || request.method !== "GET") return null;

  const cookieHeader = request.headers.get("cookie");
  const explicitCookie = readCookieValue(cookieHeader, LOCALE_COOKIE_NAME);
  const preferred = detectPreferredLocale({
    cookieHeader,
    acceptLanguage: request.headers.get("accept-language"),
    userAgent: request.headers.get("user-agent"),
  });
  if (preferred === DEFAULT_LOCALE || explicitCookie === DEFAULT_LOCALE) return null;

  const target = buildSafeSameOriginUrl(url.origin, homePath(preferred), url.search);
  return new Response(null, {
    status: 302,
    headers: { Location: target.toString(), Vary: "Accept-Language, Cookie" },
  });
}

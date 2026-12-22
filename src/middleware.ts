import { defineMiddleware } from "astro:middleware";
import { isAdminAuthenticated } from "./lib/auth/adminAuth";
import { applySecurityHeaders } from "./lib/security/headers";
import { verifySameOriginMutation } from "./lib/security/requestGuard";
import { readServerEnv } from "./lib/server/env";
import {
  buildSafeSameOriginUrl,
  redirectLocale,
  redirectSharedProject,
} from "./lib/server/localeRedirects";

const BLOCKED_PUBLIC_PATHS = new Set([
  "/mascot/index.html",
  "/mascot/README.md",
  "/mascot/mascot.d.ts",
]);
const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
const PUBLIC_ADMIN_PATHS = new Set(["/admin/login", "/api/admin/login", "/api/admin/logout"]);

interface SecFlags {
  readonly isApi: boolean;
  readonly isAdmin: boolean;
  readonly isHttps: boolean;
}

function finalizeResponse(response: Response, flags: SecFlags): Response {
  const cloned = new Response(response.body, response);
  applySecurityHeaders(cloned.headers, flags);
  return cloned;
}

async function checkAdminGate(
  request: Request,
  url: URL,
  locals: App.Locals,
  flags: SecFlags,
): Promise<Response | null> {
  if (!flags.isAdmin || PUBLIC_ADMIN_PATHS.has(url.pathname)) return null;
  const authed = await isAdminAuthenticated(request, readServerEnv(locals), flags.isHttps);
  if (authed) return null;
  if (flags.isApi) return Response.json({ error: "Unauthorized" }, { status: 401 });
  return Response.redirect(buildSafeSameOriginUrl(url.origin, "/admin/login", ""), 302);
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { request, url, locals } = context;
  const isAdminPath =
    url.pathname === "/admin" ||
    url.pathname.startsWith("/admin/") ||
    url.pathname.startsWith("/api/admin/");
  const flags: SecFlags = {
    isHttps: url.protocol === "https:",
    isApi: url.pathname.startsWith("/api/"),
    isAdmin: isAdminPath,
  };

  if (BLOCKED_PUBLIC_PATHS.has(url.pathname)) {
    return finalizeResponse(new Response("Not Found", { status: 404 }), flags);
  }

  const localeRedirect = redirectLocale(request, url, flags.isHttps);
  if (localeRedirect) return finalizeResponse(localeRedirect, flags);

  const projectRedirect = redirectSharedProject(url);
  if (projectRedirect) return finalizeResponse(projectRedirect, flags);

  if (flags.isApi && MUTATING_METHODS.has(request.method)) {
    const csrf = verifySameOriginMutation(request, url.origin);
    if (!csrf.ok) {
      return finalizeResponse(Response.json({ error: csrf.error }, { status: csrf.status }), flags);
    }
  }

  const adminDeny = await checkAdminGate(request, url, locals, flags);
  if (adminDeny) return finalizeResponse(adminDeny, flags);

  try {
    const response = await next();
    const secured = finalizeResponse(response, flags);
    if (url.pathname === "/") secured.headers.append("Vary", "Accept-Language, Cookie");
    return secured;
  } catch (err) {
    console.error("Unhandled request error", err);
    const fallback = flags.isApi
      ? Response.json({ error: "Internal server error" }, { status: 500 })
      : new Response("Internal Server Error", { status: 500 });
    return finalizeResponse(fallback, flags);
  }
});

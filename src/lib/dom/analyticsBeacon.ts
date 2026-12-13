import type { Locale } from "../../i18n/types";

let lastTrackedPath = "";

function detectDeviceType(): "mobile" | "tablet" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  if (window.innerWidth < 768) return "mobile";
  if (window.innerWidth < 1024) return "tablet";
  return "desktop";
}

export function trackPageViewOnce(locale: Locale): void {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  if (path === lastTrackedPath || path.startsWith("/admin")) return;
  lastTrackedPath = path;

  const payload = JSON.stringify({
    path,
    locale,
    referrer: document.referrer || undefined,
    deviceType: detectDeviceType(),
  });

  void fetch("/api/t", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => undefined);
}

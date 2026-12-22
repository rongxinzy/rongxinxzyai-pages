import type { SiteLocale } from "./site-types";

export const EVENT_ENDPOINT = "/api/event";
export const CTA_EVENT_NAME = "cta_click" as const;

export type CtaTarget =
  | "github_star"
  | "github_repo"
  | "installer_download"
  | "live_demo";

export interface OutboundCtaPayload {
  event: typeof CTA_EVENT_NAME;
  target: CtaTarget;
  path: string;
  locale: SiteLocale;
}

const SAFE_PATH_RE = /^\/[a-zA-Z0-9/._-]{0,199}$/;

export function normalizeAnalyticsPath(rawPath: string): string {
  const withoutQueryOrHash = rawPath.split(/[?#]/, 1)[0] ?? "";
  let normalized = withoutQueryOrHash.replace(/\/index\.html$/, "/");
  normalized = normalized.replace(/\/{2,}/g, "/");
  if (!normalized.startsWith("/")) {
    normalized = `/${normalized}`;
  }
  if (
    normalized.length > 200 ||
    normalized.includes("..") ||
    !SAFE_PATH_RE.test(normalized)
  ) {
    return "/";
  }
  return normalized;
}

export function trackOutboundCta(
  target: CtaTarget,
  locale: SiteLocale,
  options?: {
    pathname?: string;
    sendBeaconImpl?: (url: string, data?: BodyInit | null) => boolean;
    fetchImpl?: typeof fetch;
  },
): void {
  try {
    const pathname =
      options?.pathname ??
      (typeof window !== "undefined" ? window.location.pathname : "/");
    const payload: OutboundCtaPayload = {
      event: CTA_EVENT_NAME,
      target,
      path: normalizeAnalyticsPath(pathname),
      locale,
    };
    const body = JSON.stringify(payload);

    const sendBeaconFn =
      options && "sendBeaconImpl" in options
        ? options.sendBeaconImpl
        : typeof navigator !== "undefined" &&
            typeof navigator.sendBeacon === "function"
          ? navigator.sendBeacon.bind(navigator)
          : undefined;

    if (sendBeaconFn) {
      try {
        const blob = new Blob([body], { type: "application/json" });
        if (sendBeaconFn(EVENT_ENDPOINT, blob)) {
          return;
        }
      } catch {
        // Fall through to keepalive fetch fallback.
      }
    }

    const fetchFn =
      options && "fetchImpl" in options
        ? options.fetchImpl
        : typeof fetch === "function"
          ? fetch
          : undefined;

    if (!fetchFn) return;

    void Promise.resolve(
      fetchFn(EVENT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
        credentials: "omit",
      }),
    ).catch(() => {
      // Fail silently when blocked by ad blockers or network errors.
    });
  } catch {
    // Tracking must never block navigation or surface errors.
  }
}

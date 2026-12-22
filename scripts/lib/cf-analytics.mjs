export const CF_WEB_ANALYTICS_SRC =
  "https://static.cloudflareinsights.com/beacon.min.js";

const VALID_TOKEN_RE = /^[a-zA-Z0-9_-]{8,128}$/;

export function normalizeCfWebAnalyticsToken(rawToken) {
  if (typeof rawToken !== "string") return null;
  const token = rawToken.trim();
  if (!VALID_TOKEN_RE.test(token)) return null;
  return token;
}

export function buildCfWebAnalyticsTag(rawToken) {
  const token = normalizeCfWebAnalyticsToken(rawToken);
  if (!token) return null;
  return {
    tag: "script",
    attrs: {
      defer: true,
      src: CF_WEB_ANALYTICS_SRC,
      "data-cf-beacon": JSON.stringify({ token }),
    },
    injectTo: "body",
  };
}

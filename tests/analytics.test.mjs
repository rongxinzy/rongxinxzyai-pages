// Verifies client-side CTA beacon helper (sendBeacon + keepalive fetch fallback + path normalization).
import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const outfile = join(mkdtempSync(join(tmpdir(), "analytics-")), "analytics.mjs");
await build({
  entryPoints: ["src/shared/analytics.ts"],
  outfile,
  format: "esm",
  bundle: true,
  logLevel: "silent",
});
const { EVENT_ENDPOINT, normalizeAnalyticsPath, trackOutboundCta } = await import(
  pathToFileURL(outfile).href
);

test("normalizeAnalyticsPath strips query strings, hashes, and /index.html", () => {
  assert.equal(normalizeAnalyticsPath("/"), "/");
  assert.equal(normalizeAnalyticsPath("/en/index.html?utm_source=x#top"), "/en/");
  assert.equal(normalizeAnalyticsPath("/docs//guide/quick-start/?a=1"), "/docs/guide/quick-start/");
  assert.equal(normalizeAnalyticsPath("/docs/../secret"), "/");
});

test("trackOutboundCta sends minimal JSON payload via sendBeacon", async () => {
  let calledUrl = "";
  let sentBlob = null;
  let fetchCalled = false;

  trackOutboundCta("github_star", "zh-CN", {
    pathname: "/roadmap/?ref=nav#top",
    sendBeaconImpl(url, data) {
      calledUrl = url;
      sentBlob = data;
      return true;
    },
    fetchImpl: async () => {
      fetchCalled = true;
      return new Response(null, { status: 204 });
    },
  });

  assert.equal(calledUrl, EVENT_ENDPOINT);
  assert.equal(fetchCalled, false);
  assert.ok(sentBlob instanceof Blob);
  const payload = JSON.parse(await sentBlob.text());
  assert.deepEqual(payload, {
    event: "cta_click",
    target: "github_star",
    path: "/roadmap/",
    locale: "zh-CN",
  });
});

test("trackOutboundCta falls back to keepalive fetch when sendBeacon returns false or is unavailable", async () => {
  let fetchUrl = "";
  let fetchInit = null;

  trackOutboundCta("installer_download", "en", {
    pathname: "/en/#download",
    sendBeaconImpl: () => false,
    fetchImpl: async (url, init) => {
      fetchUrl = String(url);
      fetchInit = init;
      return new Response(null, { status: 204 });
    },
  });

  assert.equal(fetchUrl, EVENT_ENDPOINT);
  assert.equal(fetchInit.method, "POST");
  assert.equal(fetchInit.keepalive, true);
  assert.equal(fetchInit.credentials, "omit");
  assert.deepEqual(JSON.parse(fetchInit.body), {
    event: "cta_click",
    target: "installer_download",
    path: "/en/",
    locale: "en",
  });
});

test("trackOutboundCta fails silently when blocked or throwing", () => {
  assert.doesNotThrow(() => {
    trackOutboundCta("live_demo", "zh-CN", {
      pathname: "/",
      sendBeaconImpl() {
        throw new Error("Blocked by client");
      },
      fetchImpl: async () => {
        throw new Error("Network error");
      },
    });
  });
});

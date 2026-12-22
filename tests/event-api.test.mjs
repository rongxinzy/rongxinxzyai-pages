// Verifies functions/api/event.ts payload validation, privacy guardrails, and size limits.
import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const outfile = join(mkdtempSync(join(tmpdir(), "event-api-")), "event.mjs");
await build({
  entryPoints: ["functions/api/event.ts"],
  outfile,
  format: "esm",
  bundle: true,
  logLevel: "silent",
});
const { onRequestPost } = await import(pathToFileURL(outfile).href);

function postEvent(body, headers = {}) {
  const raw = typeof body === "string" ? body : JSON.stringify(body);
  return onRequestPost({
    request: new Request("https://www.rongxzyai.com/api/event", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...headers,
      },
      body: raw,
    }),
  });
}

test("accepts valid outbound CTA beacons with 204, no-store, and zero cookies", async () => {
  const validPayloads = [
    { event: "cta_click", target: "github_star", path: "/", locale: "zh-CN" },
    { event: "cta_click", target: "github_repo", path: "/en/docs/guide/quick-start/", locale: "en" },
    { event: "cta_click", target: "installer_download", path: "/en/", locale: "en" },
    { event: "cta_click", target: "live_demo", path: "/blog/2026-10-05-blog-launch/", locale: "zh-CN" },
  ];

  for (const payload of validPayloads) {
    const response = await postEvent(payload);
    assert.equal(response.status, 204);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(response.headers.get("set-cookie"), null);
  }
});

test("rejects unknown event names, targets, locales, or extra PII fields with 400", async () => {
  const invalidPayloads = [
    { event: "pageview", target: "github_star", path: "/", locale: "zh-CN" },
    { event: "cta_click", target: "other_link", path: "/", locale: "zh-CN" },
    { event: "cta_click", target: "github_star", path: "/", locale: "fr" },
    { event: "cta_click", target: "github_star", path: "/", locale: "zh-CN", userId: "123" },
    { event: "cta_click", target: "github_star", path: "/", locale: "zh-CN", ip: "1.2.3.4" },
    { event: "cta_click", target: "github_star", path: "/" },
  ];

  for (const payload of invalidPayloads) {
    const response = await postEvent(payload);
    assert.equal(response.status, 400);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(response.headers.get("set-cookie"), null);
  }
});

test("rejects query strings, hashes, traversal paths, and absolute URLs with 400", async () => {
  const badPaths = [
    "/?utm_source=test",
    "/docs/#install",
    "https://www.rongxzyai.com/",
    "relative/path",
    "/docs/../secret",
    "/docs//guide",
    "",
  ];

  for (const path of badPaths) {
    const response = await postEvent({
      event: "cta_click",
      target: "github_star",
      path,
      locale: "zh-CN",
    });
    assert.equal(response.status, 400, `expected 400 for path: ${path}`);
  }
});

test("rejects malformed JSON, empty body, and oversized payloads with 400", async () => {
  assert.equal((await postEvent("not-json")).status, 400);
  assert.equal((await postEvent("")).status, 400);
  assert.equal((await postEvent("[]")).status, 400);

  const oversized = JSON.stringify({
    event: "cta_click",
    target: "github_star",
    path: `/${"a".repeat(600)}`,
    locale: "en",
  });
  assert.equal((await postEvent(oversized)).status, 400);

  const declaredOversized = await postEvent(
    { event: "cta_click", target: "github_star", path: "/", locale: "en" },
    { "content-length": "9999" },
  );
  assert.equal(declaredOversized.status, 400);
});

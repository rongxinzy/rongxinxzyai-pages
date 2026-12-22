// Verifies cookieless Cloudflare Web Analytics token gating and /client-demo/* header guardrails.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  CF_WEB_ANALYTICS_SRC,
  buildCfWebAnalyticsTag,
  normalizeCfWebAnalyticsToken,
} from "../scripts/lib/cf-analytics.mjs";

test("emits no analytics tag when token is unset, empty, or malformed", () => {
  assert.equal(buildCfWebAnalyticsTag(undefined), null);
  assert.equal(buildCfWebAnalyticsTag(""), null);
  assert.equal(buildCfWebAnalyticsTag("   "), null);
  assert.equal(buildCfWebAnalyticsTag("short"), null);
  assert.equal(buildCfWebAnalyticsTag('bad"token<script>'), null);
  assert.equal(normalizeCfWebAnalyticsToken("invalid token with spaces"), null);
});

test("builds deferred cookieless Cloudflare Web Analytics script tag for valid token", () => {
  const tag = buildCfWebAnalyticsTag("  a1b2c3d4e5f6g7h8  ");
  assert.deepEqual(tag, {
    tag: "script",
    attrs: {
      defer: true,
      src: CF_WEB_ANALYTICS_SRC,
      "data-cf-beacon": '{"token":"a1b2c3d4e5f6g7h8"}',
    },
    injectTo: "body",
  });
});

test("public/_headers preserves Cache-Control: no-transform and strict same-origin CSP for /client-demo/*", async () => {
  const headers = await readFile("public/_headers", "utf8");
  const demoBlock = headers.match(/\/client-demo\/\*[\s\S]*?(?=\n\/|$)/)?.[0] ?? "";
  assert.match(demoBlock, /Cache-Control:.*no-transform/);
  assert.match(
    demoBlock,
    /Content-Security-Policy: default-src 'self'; script-src 'self' 'wasm-unsafe-eval'/,
  );
  assert.equal(
    demoBlock.includes("cloudflareinsights.com"),
    false,
    "/client-demo/* CSP must not allow external analytics scripts",
  );
});

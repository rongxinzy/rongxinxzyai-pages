// Verifies functions/api/github.ts against mocked GitHub REST API responses.
import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const outfile = join(mkdtempSync(join(tmpdir(), "github-api-")), "github.mjs");
await build({
  entryPoints: ["functions/api/github.ts"],
  outfile,
  format: "esm",
  bundle: true,
  logLevel: "silent",
});
const { onRequestGet } = await import(pathToFileURL(outfile).href);

const EXPECTED_CACHE_CONTROL =
  "public, max-age=300, s-maxage=300, stale-while-revalidate=86400";

test("returns minimal GitHub stats payload with edge cache headers", async () => {
  let seenUrl = "";
  let seenHeaders = {};
  globalThis.fetch = async (input, init) => {
    seenUrl = String(input);
    seenHeaders = init?.headers ?? {};
    return new Response(
      JSON.stringify({
        id: 123,
        full_name: "rongxinzy/RongxinAI",
        stargazers_count: 512,
        forks_count: 48,
        updated_at: "2026-12-20T10:00:00Z",
        open_issues_count: 7,
      }),
      { status: 200 },
    );
  };

  const response = await onRequestGet();
  assert.equal(seenUrl, "https://api.github.com/repos/rongxinzy/RongxinAI");
  assert.equal(seenHeaders.Authorization, undefined);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), EXPECTED_CACHE_CONTROL);
  assert.equal(
    response.headers.get("content-type"),
    "application/json; charset=utf-8",
  );
  assert.equal(response.headers.get("set-cookie"), null);

  const body = await response.json();
  assert.deepEqual(body, {
    stargazers_count: 512,
    forks_count: 48,
    updated_at: "2026-12-20T10:00:00Z",
  });
});

test("sends Bearer Authorization header when GITHUB_TOKEN is configured", async () => {
  let seenHeaders = {};
  globalThis.fetch = async (_input, init) => {
    seenHeaders = init?.headers ?? {};
    return new Response(
      JSON.stringify({
        stargazers_count: 100,
        forks_count: 12,
        updated_at: "2026-12-21T00:00:00Z",
      }),
      { status: 200 },
    );
  };

  const response = await onRequestGet({
    env: { GITHUB_TOKEN: "  ghp_example_token_123  " },
  });
  assert.equal(response.status, 200);
  assert.equal(seenHeaders.Authorization, "Bearer ghp_example_token_123");
});

test("returns 502 with Cache-Control: no-store on upstream error or network failure", async () => {
  globalThis.fetch = async () => new Response("rate limited", { status: 403 });
  const rateLimited = await onRequestGet();
  assert.equal(rateLimited.status, 502);
  assert.equal(rateLimited.headers.get("cache-control"), "no-store");

  globalThis.fetch = async () => {
    throw new Error("network timeout");
  };
  const failed = await onRequestGet();
  assert.equal(failed.status, 502);
  assert.equal(failed.headers.get("cache-control"), "no-store");
});

test("returns 502 with Cache-Control: no-store on malformed upstream payload", async () => {
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({ stargazers_count: -1, forks_count: 5, updated_at: "" }),
      { status: 200 },
    );
  const invalid = await onRequestGet();
  assert.equal(invalid.status, 502);
  assert.equal(invalid.headers.get("cache-control"), "no-store");
});

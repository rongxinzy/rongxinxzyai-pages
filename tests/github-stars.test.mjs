// Verifies GitHub star count fetching, sessionStorage TTL caching, deduplication, and fallbacks.
import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const outfile = join(mkdtempSync(join(tmpdir(), "github-stars-")), "github-stars.mjs");
await build({
  entryPoints: ["src/shared/github-stars.ts"],
  outfile,
  format: "esm",
  bundle: true,
  logLevel: "silent",
});
const {
  STAR_ENDPOINT,
  STAR_CACHE_KEY,
  STAR_CACHE_TTL_MS,
  fetchGitHubStarCount,
  readCachedStarCount,
  resetStarCountCacheForTests,
} = await import(pathToFileURL(outfile).href);

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    raw: map,
  };
}

test("fetches star count, caches in sessionStorage, and avoids refetch within TTL", async () => {
  resetStarCountCacheForTests();
  const storage = createMemoryStorage();
  let calls = 0;
  let now = 1_000_000;

  const fetchImpl = async () => {
    calls += 1;
    return new Response(JSON.stringify({ stargazers_count: 1234 }), { status: 200 });
  };

  const first = await fetchGitHubStarCount({ fetchImpl, storage, now: () => now });
  assert.equal(first, 1234);
  assert.equal(calls, 1);
  assert.ok(storage.raw.has(STAR_CACHE_KEY));

  // Clear in-memory cache to verify sessionStorage cache hit across page navigations.
  resetStarCountCacheForTests();
  now += STAR_CACHE_TTL_MS - 1000;
  assert.equal(readCachedStarCount(storage, now), 1234);

  const second = await fetchGitHubStarCount({ fetchImpl, storage, now: () => now });
  assert.equal(second, 1234);
  assert.equal(calls, 1);

  // After TTL expires, it refetches fresh data.
  now += 2000;
  const third = await fetchGitHubStarCount({
    fetchImpl: async () => {
      calls += 1;
      return new Response(JSON.stringify({ stargazers_count: 1250 }), { status: 200 });
    },
    storage,
    now: () => now,
  });
  assert.equal(third, 1250);
  assert.equal(calls, 2);
});

test("deduplicates concurrent requests from multiple mounted buttons", async () => {
  resetStarCountCacheForTests();
  const storage = createMemoryStorage();
  let calls = 0;
  let resolveFetch;
  const fetchImpl = () =>
    new Promise((resolve) => {
      calls += 1;
      resolveFetch = () =>
        resolve(new Response(JSON.stringify({ stargazers_count: 420 }), { status: 200 }));
    });

  const p1 = fetchGitHubStarCount({ fetchImpl, storage });
  const p2 = fetchGitHubStarCount({ fetchImpl, storage });
  const p3 = fetchGitHubStarCount({ fetchImpl, storage });
  assert.equal(calls, 1);

  resolveFetch();
  const results = await Promise.all([p1, p2, p3]);
  assert.deepEqual(results, [420, 420, 420]);
});

test("returns null gracefully when rate-limited (403), offline, or invalid payload", async () => {
  resetStarCountCacheForTests();
  const storage = createMemoryStorage();

  const rateLimited = await fetchGitHubStarCount({
    fetchImpl: async () => new Response("rate limit exceeded", { status: 403 }),
    storage,
  });
  assert.equal(rateLimited, null);
  assert.equal(storage.raw.has(STAR_CACHE_KEY), false);

  resetStarCountCacheForTests();
  const networkFailed = await fetchGitHubStarCount({
    fetchImpl: async () => {
      throw new Error("offline");
    },
    storage,
  });
  assert.equal(networkFailed, null);

  resetStarCountCacheForTests();
  const invalidPayload = await fetchGitHubStarCount({
    fetchImpl: async () => new Response(JSON.stringify({ stargazers_count: -5 }), { status: 200 }),
    storage,
  });
  assert.equal(invalidPayload, null);
});

test("aborts and returns null when request times out", async () => {
  resetStarCountCacheForTests();
  const storage = createMemoryStorage();

  const timedOut = await fetchGitHubStarCount({
    fetchImpl: (_url, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(new Error("aborted")));
      }),
    storage,
    timeoutMs: 25,
  });
  assert.equal(timedOut, null);
});

test("handles sessionStorage throwing without failing fetch", async () => {
  resetStarCountCacheForTests();
  const throwingStorage = {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("QuotaExceededError");
    },
  };

  const count = await fetchGitHubStarCount({
    fetchImpl: async () => new Response(JSON.stringify({ stargazers_count: 88 }), { status: 200 }),
    storage: throwingStorage,
  });
  assert.equal(count, 88);
});

test("fetches from first-party /api/github endpoint instead of api.github.com directly", async () => {
  resetStarCountCacheForTests();
  const storage = createMemoryStorage();
  let requestedUrl = "";

  assert.equal(STAR_ENDPOINT, "/api/github");
  const count = await fetchGitHubStarCount({
    fetchImpl: async (url) => {
      requestedUrl = String(url);
      return new Response(JSON.stringify({ stargazers_count: 321 }), { status: 200 });
    },
    storage,
  });
  assert.equal(count, 321);
  assert.equal(requestedUrl, "/api/github");
});

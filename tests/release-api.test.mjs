// Verifies functions/api/release.ts against mocked Velopack v2 feeds and installers.
import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const outfile = join(mkdtempSync(join(tmpdir(), "release-api-")), "release.mjs");
await build({ entryPoints: ["functions/api/release.ts"], outfile, format: "esm", bundle: true, logLevel: "silent" });
const { onRequestGet } = await import(pathToFileURL(outfile).href);

const DEFAULT_SIZES = {
  "win-x64-lite-stable": 376_979_168,
  "win-x64-cuda-stable": 772_993_960,
  "osx-arm64-lite-stable": 343_825_958,
  "osx-x64-lite-stable": 356_606_174,
};

// `channels` maps Velopack channel name -> version string or Assets array.
function mockVelopack(channels, sizes = DEFAULT_SIZES) {
  const requested = [];
  globalThis.fetch = async (input, init) => {
    const url = new URL(String(input));
    const method = init?.method ?? "GET";
    const match = url.pathname.match(/^\/v2\/velopack\/([^/]+)\/(.+)$/);
    if (!match) return new Response("not found", { status: 404 });

    const [, channel, fileName] = match;
    requested.push(`${method} ${channel}/${fileName}`);
    if (!(channel in channels)) return new Response("not found", { status: 404 });

    if (fileName === `releases.${channel}.json`) {
      const entry = channels[channel];
      const assets = Array.isArray(entry)
        ? entry
        : [{ Type: "Full", Version: entry, FileName: `ZhiYuanAgent-${entry}-${channel}-full.nupkg`, Size: 1024 }];
      return new Response(JSON.stringify({ Assets: assets }), { status: 200 });
    }

    if (method === "HEAD") {
      const size = sizes[channel];
      if (!size) return new Response("not found", { status: 404 });
      return new Response(null, { status: 200, headers: { "content-length": String(size) } });
    }

    return new Response("not found", { status: 404 });
  };
  return requested;
}

test("resolves all four Velopack v2 stable channels", async () => {
  const requested = mockVelopack({
    "win-x64-lite-stable": "2026.12.15-build.5",
    "win-x64-cuda-stable": "2026.12.15-build.5",
    "osx-arm64-lite-stable": "2026.12.15-build.5",
    "osx-x64-lite-stable": "2026.12.15-build.5",
  });
  const response = await onRequestGet();
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.version, "2026.12.15-build.5");
  assert.equal(body.artifacts.windows.url, "https://downloads.rongxzyai.com/v2/velopack/win-x64-lite-stable/ZhiYuanAgent-win-x64-lite-stable-Setup.exe");
  assert.equal(body.artifacts.windows.size, DEFAULT_SIZES["win-x64-lite-stable"]);
  assert.equal(body.artifacts.windowsCuda.url, "https://downloads.rongxzyai.com/v2/velopack/win-x64-cuda-stable/ZhiYuanAgent-win-x64-cuda-stable-Setup.exe");
  assert.equal(body.artifacts.windowsCuda.size, DEFAULT_SIZES["win-x64-cuda-stable"]);
  assert.equal(body.artifacts.macos.url, "https://downloads.rongxzyai.com/v2/velopack/osx-arm64-lite-stable/ZhiYuanAgent-osx-arm64-lite-stable-Setup.pkg");
  assert.equal(body.artifacts.macos.size, DEFAULT_SIZES["osx-arm64-lite-stable"]);
  assert.equal(body.artifacts.macosIntel.url, "https://downloads.rongxzyai.com/v2/velopack/osx-x64-lite-stable/ZhiYuanAgent-osx-x64-lite-stable-Setup.pkg");
  assert.equal(body.artifacts.macosIntel.size, DEFAULT_SIZES["osx-x64-lite-stable"]);
  assert.equal(body.artifacts.windowsCpu, undefined);
  assert.ok(!requested.some((entry) => entry.includes("linux")), "no linux artifact requests");
});

test("selects highest SemVer Full asset when feed has multiple versions", async () => {
  mockVelopack({
    "win-x64-lite-stable": [
      { Type: "Full", Version: "2026.12.15-build.2" },
      { Type: "Delta", Version: "2026.12.16-build.1" },
      { Type: "Full", Version: "2026.12.15-build.10" },
      { Type: "Full", Version: "2026.12.15-build.5" },
    ],
  });
  const body = await (await onRequestGet()).json();
  assert.equal(body.version, "2026.12.15-build.10");
  assert.equal(body.artifacts.windows.version, "2026.12.15-build.10");
});

test("staged releases serve each platform's own stable version", async () => {
  mockVelopack({
    "win-x64-lite-stable": "2026.12.16-build.1",
    "win-x64-cuda-stable": "2026.12.16-build.1",
    "osx-arm64-lite-stable": "2026.12.15-build.5",
    "osx-x64-lite-stable": "2026.12.15-build.5",
  });
  const response = await onRequestGet();
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.version, "2026.12.16-build.1");
  assert.equal(body.artifacts.windows.version, "2026.12.16-build.1");
  assert.equal(body.artifacts.windowsCuda.version, "2026.12.16-build.1");
  assert.equal(body.artifacts.macos.version, "2026.12.15-build.5");
  assert.equal(body.artifacts.macosIntel.version, "2026.12.15-build.5");
});

test("a missing optional platform is left out instead of failing the whole API", async () => {
  mockVelopack({ "win-x64-lite-stable": "2026.12.15-build.5" });
  const response = await onRequestGet();
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.deepEqual(Object.keys(body.artifacts).sort(), ["windows"]);
  assert.equal(body.artifacts.macos, undefined);
});

test("missing Windows release fails with 502", async () => {
  mockVelopack({ "osx-arm64-lite-stable": "2026.12.15-build.5" });
  assert.equal((await onRequestGet()).status, 502);
});

test("windowsCuda from a different version is not mixed in", async () => {
  mockVelopack({
    "win-x64-lite-stable": "2026.12.16-build.1",
    "win-x64-cuda-stable": "2026.12.15-build.5",
    "osx-arm64-lite-stable": "2026.12.15-build.5",
  });
  const body = await (await onRequestGet()).json();
  assert.equal(body.artifacts.windowsCuda, undefined);
  assert.equal(body.artifacts.windows.version, "2026.12.16-build.1");
});

test("missing installer HEAD content-length omits optional platform", async () => {
  mockVelopack(
    {
      "win-x64-lite-stable": "2026.12.15-build.5",
      "osx-arm64-lite-stable": "2026.12.15-build.5",
    },
    { "win-x64-lite-stable": 376_979_168 },
  );
  const body = await (await onRequestGet()).json();
  assert.equal(body.artifacts.windows.size, 376_979_168);
  assert.equal(body.artifacts.macos, undefined);
});

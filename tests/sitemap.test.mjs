import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  SITE_URL,
  collectSitemapUrls,
  distIndexToPathname,
  pathnameToLoc,
  renderRobotsTxt,
  renderSitemapXml,
} from "../scripts/generate-sitemap.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("dist index paths map to canonical trailing-slash URLs", () => {
  assert.equal(distIndexToPathname("/dist/index.html", "/dist"), "/");
  assert.equal(pathnameToLoc("/en/enterprise/"), `${SITE_URL}/en/enterprise/`);
});

test("build output includes a valid sitemap and robots.txt", async () => {
  const distDir = join(projectRoot, "dist");
  const urls = await collectSitemapUrls(distDir);
  assert.ok(urls.length >= 80, `expected many indexable routes, got ${urls.length}`);

  const locs = new Set(urls.map((entry) => entry.loc));
  for (const path of [
    "/",
    "/en/",
    "/enterprise/",
    "/en/enterprise/",
    "/roadmap/",
    "/en/roadmap/",
    "/changelog/",
    "/en/changelog/",
    "/docs/",
    "/en/docs/",
    "/blog/",
    "/blog/2026-10-05-blog-launch/",
    "/en/blog/",
    "/en/blog/2026-10-05-blog-launch/",
  ]) {
    assert.ok(locs.has(pathnameToLoc(path)), `missing ${path}`);
  }

  assert.equal(
    locs.has(pathnameToLoc("/client-demo/")),
    false,
    "sitemap must exclude noindex /client-demo/ route",
  );

  const xml = await readFile(join(distDir, "sitemap.xml"), "utf8");
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/);
  assert.match(xml, /xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9"/);
  assert.equal((xml.match(/<url>/g) ?? []).length, urls.length);
  assert.equal(xml.includes("/client-demo/"), false, "sitemap.xml must not list /client-demo/");

  const robots = await readFile(join(distDir, "robots.txt"), "utf8");
  assert.equal(robots, renderRobotsTxt());
});

test("collectSitemapUrls excludes /client-demo/ and any noindex routes", async () => {
  const dir = await mkdtemp(join(tmpdir(), "sitemap-test-"));
  try {
    await writeFile(join(dir, "index.html"), "<html><head></head><body>home</body></html>", "utf8");
    await mkdir(join(dir, "client-demo"), { recursive: true });
    await writeFile(
      join(dir, "client-demo", "index.html"),
      "<html><head></head><body>demo</body></html>",
      "utf8",
    );
    await mkdir(join(dir, "preview-demo"), { recursive: true });
    await writeFile(
      join(dir, "preview-demo", "index.html"),
      '<html><head><meta name="robots" content="noindex, nofollow" /></head><body>preview</body></html>',
      "utf8",
    );

    const urls = await collectSitemapUrls(dir);
    assert.deepEqual(
      urls.map((entry) => entry.loc),
      [`${SITE_URL}/`],
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("renderSitemapXml escapes special characters", () => {
  const xml = renderSitemapXml([{ loc: `${SITE_URL}/?a=1&b=2` }]);
  assert.match(xml, /&amp;/);
});

// vite build 之后执行：基于 dist/blog.html 为 /blog/ 与每篇文章生成静态壳与 RSS 2.0 订阅源。
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL } from "./generate-sitemap.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(projectRoot, "dist");
const shellFile = join(distDir, "blog.html");
const contentFile = join(projectRoot, "src/blog/generated/content.json");

const SITE_NAME = "知远";
const DEFAULT_TITLE = "知远博客";
const DEFAULT_DESCRIPTION = "知远的版本更新说明、本地推理技术笔记与功能设计背景。";
const BLOG_INDEX_URL = `${SITE_URL}/blog/`;
const RSS_URL = `${SITE_URL}/blog/rss.xml`;
const OG_IMAGE = `${SITE_URL}/product/zhiyuan-workspace.png`;
const OG_IMAGE_ALT = "知远桌面工作台界面";

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const serializeJsonLd = (data) =>
  JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

const BLOG_STATIC_SHELL_STYLE = `<style>
      html, body { margin: 0; background: #ffffff; }
      .blog-static-shell { min-height: 100vh; max-width: 820px; margin: 0 auto; padding: 80px 24px; box-sizing: border-box; color: #0c1222; font: 16px/1.7 "Geist Variable", "PingFang SC", "Microsoft YaHei", sans-serif; }
      .blog-static-shell h1 { margin: 8px 0 16px; font-size: clamp(28px, 4vw, 40px); letter-spacing: -.025em; line-height: 1.2; font-weight: 600; }
      .blog-static-shell h2 { margin: 32px 0 12px; font-size: 22px; line-height: 1.3; font-weight: 600; }
      .blog-static-shell time { color: #5b6478; font: 13px/1.4 "JetBrains Mono Variable", monospace; }
      .blog-static-shell p, .blog-static-shell li { color: #374151; }
      .blog-static-shell .blog-static-lead { color: #5b6478; font-size: 17px; }
      .blog-static-shell a { color: #0c1222; text-decoration: underline; }
      .blog-static-shell pre { overflow-x: auto; padding: 14px 16px; border-radius: 8px; background: #f6f8fa; font: 13px/1.6 "JetBrains Mono Variable", monospace; }
      .blog-static-shell img { max-width: 100%; height: auto; }
      .blog-static-shell ol, .blog-static-shell ul { padding-left: 1.4em; }
    </style>`;

function postUrl(slug) {
  return `${SITE_URL}/blog/${slug}/`;
}

function buildHeadExtras({ title, description, canonical, ogType, publishedTime, jsonLd }) {
  const lines = [
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${escapeHtml(DEFAULT_TITLE)} RSS" href="${RSS_URL}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="zh_CN" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />`,
    ...(publishedTime
      ? [`<meta property="article:published_time" content="${escapeHtml(publishedTime)}" />`]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`,
    BLOG_STATIC_SHELL_STYLE,
  ];
  return lines.join("\n    ");
}

function buildPostJsonLd(post, canonical, description) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description,
    datePublished: post.date,
    url: canonical,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    inLanguage: "zh-CN",
    image: OG_IMAGE,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/apple-touch-icon.png`,
      },
    },
    ...(post.tags?.length ? { keywords: post.tags } : {}),
  };
}

function buildBlogIndexJsonLd(posts) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: BLOG_INDEX_URL,
    inLanguage: "zh-CN",
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      datePublished: post.date,
      url: postUrl(post.slug),
      description: post.description || DEFAULT_DESCRIPTION,
    })),
  };
}

function renderPostStaticBody(post) {
  const lead = post.description
    ? `\n          <p class="blog-static-lead">${escapeHtml(post.description)}</p>`
    : "";
  return `<main class="blog-static-shell" aria-label="${escapeHtml(post.title)}">
        <article class="docs-prose">
          <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time>
          <h1>${escapeHtml(post.title)}</h1>${lead}
          ${post.html}
        </article>
      </main>`;
}

function renderBlogIndexStaticBody(posts) {
  const items = posts
    .map((post) => {
      const href = `/blog/${post.slug}/`;
      const desc = post.description ? `<p>${escapeHtml(post.description)}</p>` : "";
      return `<li><time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time> <a href="${escapeHtml(href)}">${escapeHtml(post.title)}</a>${desc}</li>`;
    })
    .join("\n          ");

  return `<main class="blog-static-shell" aria-label="${escapeHtml(DEFAULT_TITLE)}">
        <h1>博客</h1>
        <p class="blog-static-lead">${escapeHtml(DEFAULT_DESCRIPTION)}</p>
        <ol>
          ${items}
        </ol>
      </main>`;
}

function applyShell(html, { title, description, headExtras, rootHtml }) {
  if (!html.includes('<div id="root"></div>')) {
    throw new Error('blog: shell HTML is missing <div id="root"></div>');
  }
  return html
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      () => `<meta name="description" content="${escapeHtml(description)}" />`,
    )
    .replace("</head>", () => `    ${headExtras}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${rootHtml}</div>`);
}

function toRfc2822Date(isoDate) {
  return new Date(`${isoDate}T00:00:00Z`).toUTCString();
}

function renderRssXml(posts) {
  const lastBuildDate = posts.length > 0 ? toRfc2822Date(posts[0].date) : new Date().toUTCString();
  const items = posts
    .map((post) => {
      const link = postUrl(post.slug);
      const description = post.description || DEFAULT_DESCRIPTION;
      const categories = (post.tags ?? [])
        .map((tag) => `\n      <category>${escapeXml(tag)}</category>`)
        .join("");
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${escapeXml(toRfc2822Date(post.date))}</pubDate>
      <description>${escapeXml(description)}</description>${categories}
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(DEFAULT_TITLE)}</title>
    <link>${escapeXml(BLOG_INDEX_URL)}</link>
    <description>${escapeXml(DEFAULT_DESCRIPTION)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>
    <atom:link href="${escapeXml(RSS_URL)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

async function main() {
  const shell = await readFile(shellFile, "utf8");
  const content = JSON.parse(await readFile(contentFile, "utf8"));
  const posts = Object.entries(content)
    .map(([slug, post]) => ({ slug, ...post }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));

  for (const post of posts) {
    const title = `${post.title} · ${DEFAULT_TITLE}`;
    const description = post.description || DEFAULT_DESCRIPTION;
    const canonical = postUrl(post.slug);
    const headExtras = buildHeadExtras({
      title,
      description,
      canonical,
      ogType: "article",
      publishedTime: post.date,
      jsonLd: buildPostJsonLd(post, canonical, description),
    });
    const html = applyShell(shell, {
      title,
      description,
      headExtras,
      rootHtml: renderPostStaticBody(post),
    });
    const outFile = join(distDir, "blog", post.slug, "index.html");
    await mkdir(dirname(outFile), { recursive: true });
    await writeFile(outFile, html, "utf8");
  }

  const indexHeadExtras = buildHeadExtras({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    canonical: BLOG_INDEX_URL,
    ogType: "website",
    publishedTime: undefined,
    jsonLd: buildBlogIndexJsonLd(posts),
  });
  const indexHtml = applyShell(shell, {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    headExtras: indexHeadExtras,
    rootHtml: renderBlogIndexStaticBody(posts),
  });
  const homeFile = join(distDir, "blog", "index.html");
  await mkdir(dirname(homeFile), { recursive: true });
  await writeFile(homeFile, indexHtml, "utf8");

  const rssFile = join(distDir, "blog", "rss.xml");
  await writeFile(rssFile, renderRssXml(posts), "utf8");

  await unlink(shellFile);

  console.log(`blog: emitted ${posts.length + 1} pages and rss.xml under dist/blog/`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

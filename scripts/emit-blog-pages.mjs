// vite build 之后执行：基于 dist/blog.html 为 /blog/、/en/blog/ 与每篇文章生成静态壳与 RSS 2.0 订阅源。
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL } from "./generate-sitemap.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(projectRoot, "dist");
const shellFile = join(distDir, "blog.html");
const contentFile = join(projectRoot, "src/blog/generated/content.json");

const RSS_URL = `${SITE_URL}/blog/rss.xml`;

const LOCALES = [
  {
    id: "zh",
    outDir: "blog",
    lang: "zh-CN",
    hrefLang: "zh-CN",
    ogLocale: "zh_CN",
    siteName: "知远",
    heading: "博客",
    defaultTitle: "知远博客",
    defaultDescription: "知远的版本更新说明、本地推理技术笔记与功能设计背景。",
    pathPrefix: "/blog/",
    alternatePrefix: "/en/blog/",
    ogImage: `${SITE_URL}/product/zhiyuan-workspace.png`,
    ogImageAlt: "知远桌面工作台界面",
    indexNotice: "",
    postNotice: "",
  },
  {
    id: "en",
    outDir: join("en", "blog"),
    lang: "en",
    hrefLang: "en",
    ogLocale: "en_US",
    siteName: "Seriya",
    heading: "Blog",
    defaultTitle: "Seriya Blog",
    defaultDescription:
      "Release notes, local inference technical notes, and feature design background for Seriya.",
    pathPrefix: "/en/blog/",
    alternatePrefix: "/blog/",
    ogImage: `${SITE_URL}/product/zhiyuan-workspace-en.png`,
    ogImageAlt: "Seriya desktop AI workspace",
    indexNotice:
      "Full articles are currently published in Chinese. English titles and summaries are listed below.",
    postNotice:
      "The full text of this post is currently available in Chinese only.",
  },
];

const ZHIYUAN_FAVICONS = `<link rel="icon" type="image/svg+xml" href="/favicon-light.svg" media="(prefers-color-scheme: light)" />
    <link rel="icon" type="image/svg+xml" href="/favicon-dark.svg" media="(prefers-color-scheme: dark)" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />`;

const SERIYA_FAVICONS = `<link rel="icon" type="image/png" sizes="32x32" href="/brand/seriya-favicon-32.png" />
    <link rel="apple-touch-icon" href="/brand/seriya-apple-touch-icon.png" />`;

function withLocaleFavicons(html, lang) {
  const favicons = lang === "en" ? SERIYA_FAVICONS : ZHIYUAN_FAVICONS;
  return html.replace(ZHIYUAN_FAVICONS, () => favicons);
}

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

function postPathname(slug, prefix) {
  return slug ? `${prefix}${slug}/` : prefix;
}

function absoluteUrl(pathname) {
  return new URL(pathname, SITE_URL).href;
}

function localizedTitle(post, locale) {
  return locale.id === "en" && post.titleEn ? post.titleEn : post.title;
}

function localizedDescription(post, locale) {
  return locale.id === "en" && post.descriptionEn
    ? post.descriptionEn
    : post.description || locale.defaultDescription;
}

function localizedTags(post, locale) {
  return locale.id === "en" && post.tagsEn?.length ? post.tagsEn : post.tags;
}

function buildHeadExtras({
  title,
  description,
  canonicalPath,
  alternatePath,
  locale,
  ogType,
  publishedTime,
  jsonLd,
}) {
  const canonical = absoluteUrl(canonicalPath);
  const alternate = absoluteUrl(alternatePath);
  const lines = [
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<link rel="alternate" hreflang="${locale.hrefLang}" href="${escapeHtml(canonical)}" />`,
    `<link rel="alternate" hreflang="${locale.lang === "en" ? "zh-CN" : "en"}" href="${escapeHtml(alternate)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(locale.lang === "en" ? alternate : canonical)}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${escapeHtml(LOCALES[0].defaultTitle)} RSS" href="${RSS_URL}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="${escapeHtml(locale.siteName)}" />`,
    `<meta property="og:locale" content="${locale.ogLocale}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:image" content="${locale.ogImage}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(locale.ogImageAlt)}" />`,
    ...(publishedTime
      ? [`<meta property="article:published_time" content="${escapeHtml(publishedTime)}" />`]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${locale.ogImage}" />`,
    `<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`,
    BLOG_STATIC_SHELL_STYLE,
  ];
  return lines.join("\n    ");
}

function buildPostJsonLd(post, canonical, description, locale) {
  const tags = localizedTags(post, locale);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: localizedTitle(post, locale),
    description,
    datePublished: post.date,
    url: canonical,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    inLanguage: locale.lang,
    image: locale.ogImage,
    author: {
      "@type": "Organization",
      name: locale.siteName,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: locale.siteName,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/apple-touch-icon.png`,
      },
    },
    ...(tags?.length ? { keywords: tags } : {}),
  };
}

function buildBlogIndexJsonLd(posts, locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: locale.defaultTitle,
    description: locale.defaultDescription,
    url: absoluteUrl(locale.pathPrefix),
    inLanguage: locale.lang,
    publisher: {
      "@type": "Organization",
      name: locale.siteName,
      url: SITE_URL,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: localizedTitle(post, locale),
      datePublished: post.date,
      url: absoluteUrl(postPathname(post.slug, locale.pathPrefix)),
      description: localizedDescription(post, locale),
    })),
  };
}

function renderPostStaticBody(post, locale) {
  const title = localizedTitle(post, locale);
  const description = locale.id === "en" && post.descriptionEn ? post.descriptionEn : post.description;
  const lead = description
    ? `\n          <p class="blog-static-lead">${escapeHtml(description)}</p>`
    : "";
  const notice = locale.postNotice
    ? `\n          <p>${escapeHtml(locale.postNotice)} <a href="${escapeHtml(postPathname(post.slug, "/blog/"))}">View Chinese edition</a></p>`
    : "";
  return `<main class="blog-static-shell" aria-label="${escapeHtml(title)}">
        <article class="docs-prose">
          <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time>
          <h1>${escapeHtml(title)}</h1>${lead}${notice}
          <div lang="zh-CN">${post.html}</div>
        </article>
      </main>`;
}

function renderBlogIndexStaticBody(posts, locale) {
  const items = posts
    .map((post) => {
      const href = postPathname(post.slug, locale.pathPrefix);
      const title = localizedTitle(post, locale);
      const description =
        locale.id === "en" && post.descriptionEn ? post.descriptionEn : post.description;
      const desc = description ? `<p>${escapeHtml(description)}</p>` : "";
      return `<li><time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time> <a href="${escapeHtml(href)}">${escapeHtml(title)}</a>${desc}</li>`;
    })
    .join("\n          ");

  const notice = locale.indexNotice
    ? `\n        <p>${escapeHtml(locale.indexNotice)}</p>`
    : "";

  return `<main class="blog-static-shell" aria-label="${escapeHtml(locale.defaultTitle)}">
        <h1>${escapeHtml(locale.heading)}</h1>
        <p class="blog-static-lead">${escapeHtml(locale.defaultDescription)}</p>${notice}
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
  const zh = LOCALES[0];
  const lastBuildDate = posts.length > 0 ? toRfc2822Date(posts[0].date) : new Date().toUTCString();
  const items = posts
    .map((post) => {
      const link = absoluteUrl(postPathname(post.slug, zh.pathPrefix));
      const description = post.description || zh.defaultDescription;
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
    <title>${escapeXml(zh.defaultTitle)}</title>
    <link>${escapeXml(absoluteUrl(zh.pathPrefix))}</link>
    <description>${escapeXml(zh.defaultDescription)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>
    <atom:link href="${escapeXml(RSS_URL)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

async function emitLocale(shell, posts, locale) {
  const localeShell = withLocaleFavicons(
    shell.replace(/<html lang="[^"]*">/, () => `<html lang="${locale.lang}">`),
    locale.id,
  );

  for (const post of posts) {
    const title = `${localizedTitle(post, locale)} · ${locale.defaultTitle}`;
    const description = localizedDescription(post, locale);
    const canonicalPath = postPathname(post.slug, locale.pathPrefix);
    const alternatePath = postPathname(post.slug, locale.alternatePrefix);
    const canonical = absoluteUrl(canonicalPath);
    const headExtras = buildHeadExtras({
      title,
      description,
      canonicalPath,
      alternatePath,
      locale,
      ogType: "article",
      publishedTime: post.date,
      jsonLd: buildPostJsonLd(post, canonical, description, locale),
    });
    const html = applyShell(localeShell, {
      title,
      description,
      headExtras,
      rootHtml: renderPostStaticBody(post, locale),
    });
    const outFile = join(distDir, locale.outDir, post.slug, "index.html");
    await mkdir(dirname(outFile), { recursive: true });
    await writeFile(outFile, html, "utf8");
  }

  const indexCanonicalPath = locale.pathPrefix;
  const indexAlternatePath = locale.alternatePrefix;
  const indexHeadExtras = buildHeadExtras({
    title: locale.defaultTitle,
    description: locale.defaultDescription,
    canonicalPath: indexCanonicalPath,
    alternatePath: indexAlternatePath,
    locale,
    ogType: "website",
    publishedTime: undefined,
    jsonLd: buildBlogIndexJsonLd(posts, locale),
  });
  const indexHtml = applyShell(localeShell, {
    title: locale.defaultTitle,
    description: locale.defaultDescription,
    headExtras: indexHeadExtras,
    rootHtml: renderBlogIndexStaticBody(posts, locale),
  });
  const homeFile = join(distDir, locale.outDir, "index.html");
  await mkdir(dirname(homeFile), { recursive: true });
  await writeFile(homeFile, indexHtml, "utf8");

  return posts.length + 1;
}

async function main() {
  const shell = await readFile(shellFile, "utf8");
  const content = JSON.parse(await readFile(contentFile, "utf8"));
  const posts = Object.entries(content)
    .map(([slug, post]) => ({ slug, ...post }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));

  let total = 0;
  for (const locale of LOCALES) {
    total += await emitLocale(shell, posts, locale);
  }

  const rssFile = join(distDir, "blog", "rss.xml");
  await writeFile(rssFile, renderRssXml(posts), "utf8");

  await unlink(shellFile);

  console.log(`blog: emitted ${total} pages under dist/blog/ and dist/en/blog/ plus rss.xml`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

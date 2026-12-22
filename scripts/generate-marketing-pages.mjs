import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadRoadmap } from "./validate-roadmap.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://www.rongxzyai.com";
const zhiyuanImageUrl = `${siteUrl}/product/zhiyuan-workspace.png`;
const seriyaImageUrl = `${siteUrl}/product/zhiyuan-workspace-en.png`;
const seriyaLogoUrl = `${siteUrl}/brand/seriya-owl-scarf-logo.jpg`;
const zhiyuanLogoUrl = `${siteUrl}/apple-touch-icon.png`;

const zhiyuanFavicons = `<link rel="icon" type="image/svg+xml" href="/favicon-light.svg" media="(prefers-color-scheme: light)" />
    <link rel="icon" type="image/svg+xml" href="/favicon-dark.svg" media="(prefers-color-scheme: dark)" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />`;

const seriyaFavicons = `<link rel="icon" type="image/png" sizes="32x32" href="/brand/seriya-favicon-32.png" />
    <link rel="apple-touch-icon" href="/brand/seriya-apple-touch-icon.png" />`;
const roadmap = await loadRoadmap();

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function serializeJsonLd(data) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function roadmapItems(milestone) {
  return milestone.items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      if (a.item.date === b.item.date) return b.index - a.index;
      return a.item.date < b.item.date ? 1 : -1;
    })
    .map(({ item }) => item);
}

const pages = [
  {
    file: "index.html",
    lang: "zh-CN",
    ogLocale: "zh_CN",
    page: "home",
    path: "/",
    alternatePath: "/en/",
    title: "知远 — 本地优先的开源桌面 AI 工作台，支持自带 API Key 与本地模型",
    description:
      "知远是本地优先的开源桌面 AI 工作台，用于撰写报告、整理表格和修改代码。支持自带 DeepSeek、OpenAI、Anthropic、OpenRouter 等云端 API Key；Windows x64 CUDA 版内置 llama.cpp 本地 GGUF 推理，macOS 与 Windows 轻量版使用云端接口。",
    heroTitle: "你的电脑，就是 AI 工作台。",
    heroLead:
      "在一个窗口中撰写报告、整理表格和修改代码。本地优先，支持自带 DeepSeek、OpenAI、Anthropic、OpenRouter 或任意兼容 OpenAI 接口的 API Key，或在 Windows x64 CUDA 版运行本地 GGUF 模型。macOS 与 Windows 轻量版使用云端接口，本地推理不出本机。",
    staticAction: "下载知远",
    staticHref: "/#download",
    imageAlt: "知远桌面工作台界面",
    schemaName: "知远",
  },
  {
    file: "en/index.html",
    lang: "en",
    ogLocale: "en_US",
    page: "home",
    path: "/en/",
    alternatePath: "/",
    title: "Seriya — Local-first desktop AI agent, powered by open-source RongxinAI (ZhiYuan Agent)",
    description:
      "Seriya, powered by open-source RongxinAI (ZhiYuan Agent), is a local-first desktop AI agent for reports, spreadsheets, and code. Bring your own API key (DeepSeek, OpenAI, Anthropic, OpenRouter, or any OpenAI-compatible API) on macOS and Windows Lite, or run local GGUF models with llama.cpp on Windows x64 CUDA.",
    heroTitle: "Your desktop, with an intelligent companion.",
    heroLead:
      "Seriya, powered by open-source RongxinAI (ZhiYuan Agent). A local-first desktop AI agent for reports, spreadsheets, and code. Bring your own API key (DeepSeek, OpenAI, Anthropic, OpenRouter, or any OpenAI-compatible API) on macOS and Windows Lite, or run local GGUF models on Windows CUDA.",
    staticAction: "Download Seriya",
    staticHref: "/en/#download",
    imageAlt: "Seriya desktop AI workspace",
    schemaName: "Seriya",
    imageUrl: seriyaImageUrl,
  },
  {
    file: "enterprise/index.html",
    lang: "zh-CN",
    ogLocale: "zh_CN",
    page: "enterprise",
    path: "/enterprise/",
    alternatePath: "/en/enterprise/",
    title: "知远企业版 — AI Native 经营底座与数字员工平台",
    description:
      "面向企业生产的数字员工运行与管理平台。通过岗位数字员工、专属个人搭档、Kubernetes 私有化部署与全链路权限治理，将自然交办转化为可追踪的业务交付。",
    heroTitle: "AI Native 经营底座",
    heroLead:
      "面向企业生产的数字员工运行与管理平台。通过岗位数字员工、专属个人搭档与全链路权限治理，将自然交办转化为可追踪、可验收的业务交付。",
    staticAction: "讨论企业试点",
    staticHref: "/enterprise/#contact",
    imageAlt: "知远桌面工作台界面",
    schemaName: "知远企业版",
  },
  {
    file: "en/enterprise/index.html",
    lang: "en",
    ogLocale: "en_US",
    page: "enterprise",
    path: "/en/enterprise/",
    alternatePath: "/enterprise/",
    title: "Seriya Enterprise — Digital Employee Platform & AI Native Foundation",
    description:
      "Seriya Enterprise: platform for running and governing digital employees, personal companions, private Kubernetes deployment and end-to-end access controls.",
    heroTitle: "AI Native operating foundation",
    heroLead:
      "Seriya Enterprise is a platform for running and governing digital employees. Role-based digital employees, personal companions and end-to-end access controls turn natural requests into auditable deliverables.",
    staticAction: "Discuss a pilot",
    staticHref: "/en/enterprise/#contact",
    imageAlt: "Seriya desktop AI workspace",
    schemaName: "Seriya Enterprise",
    imageUrl: seriyaImageUrl,
  },
  {
    file: "roadmap/index.html",
    lang: "zh-CN",
    ogLocale: "zh_CN",
    page: "roadmap",
    path: "/roadmap/",
    alternatePath: "/en/roadmap/",
    title: "知远路线图 — 桌面版",
    description:
      "知远开源桌面应用的阶段规划：打包更新、本地推理、专家与连接器、沙箱与运行稳定性。每项规划关联对应 Pull Request 或 Issue。",
    heroTitle: "桌面版路线图",
    heroLead: "开源桌面应用的阶段规划与推进状态。",
    staticAction: "在 GitHub 上 Star",
    staticHref: "https://github.com/rongxinzy/RongxinAI",
    imageAlt: "知远桌面工作台界面",
    schemaName: "知远桌面版路线图",
  },
  {
    file: "en/roadmap/index.html",
    lang: "en",
    ogLocale: "en_US",
    page: "roadmap",
    path: "/en/roadmap/",
    alternatePath: "/roadmap/",
    title: "Seriya roadmap — Open-source desktop agent milestones",
    description:
      "Packaging, llama.cpp local inference, experts and connectors, and runtime stability milestones for the Seriya desktop agent.",
    heroTitle: "Desktop roadmap",
    heroLead:
      "Active tracks and delivered milestones for the open-source desktop app.",
    staticAction: "Star on GitHub",
    staticHref: "https://github.com/rongxinzy/RongxinAI",
    imageAlt: "Seriya desktop AI workspace",
    schemaName: "Seriya desktop roadmap",
    imageUrl: seriyaImageUrl,
  },
  {
    file: "changelog/index.html",
    lang: "zh-CN",
    ogLocale: "zh_CN",
    page: "changelog",
    path: "/changelog/",
    alternatePath: "/en/changelog/",
    title: "知远更新日志 — 桌面版",
    description:
      "知远开源桌面应用的每日合并记录，按时间与模块整理，每条对应一个 Pull Request。",
    heroTitle: "桌面版更新日志",
    heroLead: "已合并的功能改动、界面修缮与稳定性修复记录。",
    staticAction: "查看路线图",
    staticHref: "/roadmap/",
    imageAlt: "知远桌面工作台界面",
    schemaName: "知远桌面版更新日志",
  },
  {
    file: "en/changelog/index.html",
    lang: "en",
    ogLocale: "en_US",
    page: "changelog",
    path: "/en/changelog/",
    alternatePath: "/changelog/",
    title: "Seriya changelog — Desktop app updates",
    description:
      "Chronological record of merged changes for the open-source Seriya desktop app, grouped by date and area.",
    heroTitle: "Desktop changelog",
    heroLead:
      "Merged features, interface refinements and stability fixes by date.",
    staticAction: "View roadmap",
    staticHref: "/en/roadmap/",
    imageAlt: "Seriya desktop AI workspace",
    schemaName: "Seriya desktop changelog",
    imageUrl: seriyaImageUrl,
  },
];

function absoluteUrl(path) {
  return new URL(path, siteUrl).href;
}

function renderRoadmapStatic(page) {
  const blocks = roadmap.milestones
    .map((milestone) => {
      const title =
        page.lang === "en" && milestone.titleEn ? milestone.titleEn : milestone.title;
      const done = milestone.items.filter((item) => item.done).length;
      const items = roadmapItems(milestone)
        .map((item) => {
          const text = page.lang === "en" && item.textEn ? item.textEn : item.text;
          return `<li><a href="${escapeHtml(item.url)}">${escapeHtml(item.date)} ${escapeHtml(text)}</a></li>`;
        })
        .join("");
      return `<section><h2>${escapeHtml(title)}</h2><p>${done} / ${milestone.items.length}</p><ul>${items}</ul></section>`;
    })
    .join("");

  return `<main class="marketing-static-shell" aria-label="${escapeHtml(page.schemaName)}">
        <h1>${escapeHtml(page.heroTitle)}</h1>
        <p>${escapeHtml(page.heroLead)}</p>
        <a href="${page.staticHref}">${escapeHtml(page.staticAction)}</a>
        ${blocks}
      </main>`;
}

function renderPage(page) {
  const canonical = absoluteUrl(page.path);
  const alternate = absoluteUrl(page.alternatePath);
  const isEnglish = page.lang === "en";
  const isHome = page.page === "home";
  const staticBackground = "#ffffff";
  const staticText = "#0c1222";
  const staticMuted = "#5b6478";
  const staticButtonBackground = "#090d16";
  const themeTags =
    page.page === "roadmap"
      ? `<meta name="theme-color" content="${staticBackground}" media="(prefers-color-scheme: light)" />\n    <meta name="theme-color" content="#10141c" media="(prefers-color-scheme: dark)" />`
      : `<meta name="theme-color" content="${staticBackground}" />`;
  const roadmapCss =
    page.page === "roadmap"
      ? `
      .marketing-static-shell section a { display: inline; margin: 0; padding: 0; border-radius: 0; background: none; color: inherit; font-size: inherit; font-weight: 400; letter-spacing: 0; text-decoration: underline; }
      .marketing-static-shell h2 { margin: 32px 0 8px; font-size: 22px; }
      .marketing-static-shell ul { max-width: 680px; padding-left: 1.2em; }
      @media (prefers-color-scheme: dark) { html, body { background: #10141c; } .marketing-static-shell { color: #f3f5f8; } .marketing-static-shell p, .marketing-static-shell li { color: #c5cedb; } }`
      : "";
  const pageImage = page.imageUrl ?? zhiyuanImageUrl;
  const siteName = isEnglish ? "Seriya" : "知远";
  /** @type {Record<string, unknown>[]} */
  const graph = [];

  graph.push({
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    legalName: isEnglish
      ? "Beijing Rongxin Zhiyuan Technology Co., Ltd."
      : "北京荣鑫智远科技有限公司",
    url: siteUrl,
    logo: isEnglish ? seriyaLogoUrl : zhiyuanLogoUrl,
    sameAs: ["https://github.com/rongxinzy/RongxinAI"],
  });
  graph.push({
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteName,
    url: isEnglish ? `${siteUrl}/en/` : `${siteUrl}/`,
    inLanguage: page.lang,
    publisher: { "@id": `${siteUrl}/#organization` },
  });

  if (page.page === "home") {
    graph.push({
      "@type": "SoftwareApplication",
      name: page.schemaName,
      description: page.description,
      url: canonical,
      inLanguage: page.lang,
      image: pageImage,
      alternateName: isEnglish
        ? ["Seriya Agent", "RongxinAI", "ZhiYuan Agent"]
        : ["ZhiYuan Agent", "RongxinAI"],
      codeRepository: "https://github.com/rongxinzy/RongxinAI",
      downloadUrl: `${siteUrl}${isEnglish ? "/en/#download" : "/#download"}`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows 10, Windows 11, macOS",
      license: "https://www.gnu.org/licenses/agpl-3.0.html",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: isEnglish ? "USD" : "CNY",
      },
    });
  } else {
    graph.push({
      "@type": "WebPage",
      name: page.schemaName,
      description: page.description,
      url: canonical,
      inLanguage: page.lang,
      image: pageImage,
      isPartOf: { "@id": `${siteUrl}/#website` },
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return `<!doctype html>
<html lang="${page.lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${themeTags}
    <meta name="description" content="${escapeHtml(page.description)}" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" hreflang="zh-CN" href="${isEnglish ? alternate : canonical}" />
    <link rel="alternate" hreflang="en" href="${isEnglish ? canonical : alternate}" />
    <link rel="alternate" hreflang="x-default" href="${isEnglish ? alternate : canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeHtml(siteName)}" />
    <meta property="og:locale" content="${page.ogLocale}" />
    <meta property="og:locale:alternate" content="${isEnglish ? "zh_CN" : "en_US"}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:image" content="${pageImage}" />
    <meta property="og:image:alt" content="${escapeHtml(page.imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${pageImage}" />
    ${isEnglish ? seriyaFavicons : zhiyuanFavicons}
    <title>${escapeHtml(page.title)}</title>
    <script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>
    <style>
      html, body { margin: 0; background: ${staticBackground}; }
      .marketing-static-shell { min-height: 100vh; max-width: 1180px; margin: 0 auto; padding: 96px 24px; box-sizing: border-box; color: ${staticText}; font: 16px/1.6 "Geist Variable", "PingFang SC", "Microsoft YaHei", sans-serif; }
      .marketing-static-shell h1 { max-width: 20ch; margin: 0 0 20px; font-size: clamp(34px, 6vw, 64px); letter-spacing: -.03em; line-height: 1.15; font-weight: 600; }
      .marketing-static-shell p { max-width: 680px; color: ${staticMuted}; font-size: 18px; line-height: 1.6; }
      .marketing-static-shell a { display: inline-block; margin-top: 12px; padding: 13px 24px; border-radius: 9999px; background: ${staticButtonBackground}; color: #fff; font: inherit; font-size: 13px; font-weight: 600; letter-spacing: .04em; text-decoration: none; }${roadmapCss}
    </style>
  </head>
  <body>
    <div id="root" data-marketing-locale="${page.lang}" data-marketing-page="${page.page}">
      ${page.page === "roadmap" ? renderRoadmapStatic(page) : `<main class="marketing-static-shell" aria-label="${page.schemaName}">
        <h1>${page.heroTitle}</h1>
        <p>${page.heroLead}</p>
        <a href="${page.staticHref}">${page.staticAction}</a>
      </main>`}
    </div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;
}

await Promise.all(
  pages.map(async (page) => {
    const output = resolve(projectRoot, page.file);
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, renderPage(page), "utf8");
  }),
);

import { useEffect, useMemo } from "react";
import { Header, Footer } from "../editorial/SiteChrome";
import { COPY } from "../editorial/copy";
import { cn } from "../lib/utils";
import type { SiteLocale } from "../shared/site-types";
import { findFragmentTarget } from "../shared/site-navigation";
import { ArticleStarCallout } from "../shared/GitHubStarButton";
import { useSiteRelease } from "../shared/release";
import type { BlogPost } from "./types";
import rawContent from "./generated/content.json";

const CONTENT = rawContent as unknown as Record<string, BlogPost>;

type BlogLocale = "zh" | "en";
type BlogEntry = BlogPost & { slug: string };

const UI = {
  zh: {
    siteLocale: "zh-CN" as SiteLocale,
    htmlLang: "zh-CN",
    heading: "博客",
    lead: "版本更新说明、本地推理技术笔记与功能设计背景。",
    titleSuffix: "知远博客",
    skipToContent: "跳至正文",
    notFound: "未找到这篇文章",
    notFoundLead: "此地址没有对应的文章。",
    backToList: "返回博客列表",
    backToListArrow: "← 返回博客列表",
    navLabel: "博客文章导航",
    prev: "上一篇",
    next: "下一篇",
    indexNotice: null as string | null,
    postNoticeTitle: null as string | null,
    postNoticeBody: null as string | null,
    postNoticeLink: null as string | null,
    sourceLangBadge: null as string | null,
  },
  en: {
    siteLocale: "en" as SiteLocale,
    htmlLang: "en",
    heading: "Blog",
    lead: "Release notes, local inference technical notes, and feature design background.",
    titleSuffix: "Seriya Blog",
    skipToContent: "Skip to content",
    notFound: "Post not found",
    notFoundLead: "There is no post at this address.",
    backToList: "Back to Blog",
    backToListArrow: "← Back to Blog",
    navLabel: "Blog post navigation",
    prev: "Previous",
    next: "Next",
    indexNotice:
      "Full articles are currently published in Chinese. English titles and summaries are listed below.",
    postNoticeTitle: "Chinese original",
    postNoticeBody:
      "The full text of this post is currently available in Chinese only. Use your browser's built-in translation or open the Chinese edition directly.",
    postNoticeLink: "View Chinese edition",
    sourceLangBadge: "ZH",
  },
} as const;

type BlogUi = (typeof UI)[BlogLocale];

// 按日期倒序，新文章在前。
const POSTS: BlogEntry[] = Object.entries(CONTENT)
  .map(([slug, post]) => ({ slug, ...post }))
  .sort((a, b) => b.date.localeCompare(a.date));

function detectLocale(): BlogLocale {
  const path = window.location.pathname;
  return path === "/en/blog" || path.startsWith("/en/blog/") ? "en" : "zh";
}

function currentSlug(locale: BlogLocale): string {
  return window.location.pathname
    .replace(/\/index\.html$/, "/")
    .replace(locale === "en" ? /^\/en\/blog\/?/ : /^\/blog\/?/, "")
    .replace(/\/+$/, "");
}

function blogHref(slug: string, locale: BlogLocale): string {
  const prefix = locale === "en" ? "/en/blog/" : "/blog/";
  return slug ? `${prefix}${slug}/` : prefix;
}

function postTitle(post: BlogEntry, locale: BlogLocale): string {
  return locale === "en" && post.titleEn ? post.titleEn : post.title;
}

function postDescription(post: BlogEntry, locale: BlogLocale): string {
  return locale === "en" && post.descriptionEn
    ? post.descriptionEn
    : post.description;
}

function postTags(post: BlogEntry, locale: BlogLocale): string[] {
  return locale === "en" && post.tagsEn?.length ? post.tagsEn : post.tags;
}

function Tags({
  tags,
  sourceBadge,
  className,
}: {
  tags: string[];
  sourceBadge?: string | null;
  className?: string;
}) {
  if (tags.length === 0 && !sourceBadge) return null;
  return (
    <span className={cn("flex flex-wrap gap-1.5", className)}>
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full bg-mist px-2.5 py-1 text-caption leading-none text-muted"
        >
          {tag}
        </span>
      ))}
      {sourceBadge ? (
        <span className="rounded-full border border-hairline px-2 py-1 font-mono text-micro leading-none text-muted">
          {sourceBadge}
        </span>
      ) : null}
    </span>
  );
}

function BlogIndex({ locale, ui }: { locale: BlogLocale; ui: BlogUi }) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <h1 className="text-[clamp(30px,3.6vw,40px)] font-semibold leading-[1.18] tracking-[-0.025em] text-ink">
        {ui.heading}
      </h1>
      <p className="mt-3 text-base leading-7 text-muted">{ui.lead}</p>
      {ui.indexNotice ? (
        <p className="mt-5 rounded-xl border border-hairline bg-mist/60 px-4 py-3 text-sm leading-6 text-muted">
          {ui.indexNotice}
        </p>
      ) : null}
      <ol className="mt-10 border-t border-hairline">
        {POSTS.map((post) => {
          const title = postTitle(post, locale);
          const description = postDescription(post, locale);
          const tags = postTags(post, locale);
          return (
            <li key={post.slug} className="border-b border-hairline">
              <a
                href={blogHref(post.slug, locale)}
                className="group grid gap-2.5 py-7 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
              >
                <time
                  dateTime={post.date}
                  className="tnum pt-1 font-mono text-caption text-muted"
                >
                  {post.date}
                </time>
                <div className="flex flex-col gap-2.5">
                  <h2 className="text-xl font-semibold tracking-tight text-ink transition-colors duration-200 group-hover:text-accent">
                    {title}
                  </h2>
                  {description ? (
                    <span className="text-sm leading-6 text-muted">
                      {description}
                    </span>
                  ) : null}
                  <Tags
                    tags={tags}
                    sourceBadge={ui.sourceLangBadge}
                    className="mt-1"
                  />
                </div>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function PostView({
  post,
  index,
  locale,
  ui,
}: {
  post: BlogEntry;
  index: number;
  locale: BlogLocale;
  ui: BlogUi;
}) {
  // POSTS 新在前：上一篇是更早的一篇，下一篇是更新的一篇。
  const prev = POSTS[index + 1];
  const next = POSTS[index - 1];
  const copy = COPY[ui.siteLocale];
  const title = postTitle(post, locale);
  const description = postDescription(post, locale);
  const tags = postTags(post, locale);
  const card =
    "group flex flex-col gap-1 rounded-xl border border-hairline bg-ground px-4 py-3 transition-colors duration-200 hover:bg-mist";
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <time
          dateTime={post.date}
          className="tnum font-mono text-caption text-muted"
        >
          {post.date}
        </time>
        <Tags tags={tags} sourceBadge={ui.sourceLangBadge} />
      </div>
      <h1 className="mt-3 text-[clamp(30px,3.6vw,40px)] font-semibold leading-[1.2] tracking-[-0.025em] text-ink">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 text-base leading-7 text-muted">{description}</p>
      ) : null}
      {ui.postNoticeBody ? (
        <aside
          aria-label={ui.postNoticeTitle ?? undefined}
          className="mt-6 rounded-xl border border-hairline bg-mist/60 px-4 py-3.5 text-sm leading-6 text-muted"
        >
          <p className="font-medium text-ink">{ui.postNoticeTitle}</p>
          <p className="mt-1">
            {ui.postNoticeBody}{" "}
            <a
              href={blogHref(post.slug, "zh")}
              lang="zh-CN"
              className="text-accent underline-offset-2 hover:underline"
            >
              {ui.postNoticeLink}
            </a>
          </p>
        </aside>
      ) : null}
      <article
        lang="zh-CN"
        className="docs-prose prose mt-10 max-w-none"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
      <ArticleStarCallout locale={ui.siteLocale} copy={copy} />
      <nav
        aria-label={ui.navLabel}
        className="mt-14 border-t border-hairline pt-8"
      >
        <a
          href={blogHref("", locale)}
          className="text-sm text-accent transition-colors duration-200 hover:underline"
        >
          {ui.backToListArrow}
        </a>
        {prev || next ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <a href={blogHref(prev.slug, locale)} className={card}>
                <span className="text-caption text-muted">{ui.prev}</span>
                <span className="text-sm font-medium text-ink group-hover:text-accent">
                  {postTitle(prev, locale)}
                </span>
              </a>
            ) : (
              <span className="hidden sm:block" aria-hidden="true" />
            )}
            {next ? (
              <a
                href={blogHref(next.slug, locale)}
                className={cn(card, "sm:text-right")}
              >
                <span className="text-caption text-muted">{ui.next}</span>
                <span className="text-sm font-medium text-ink group-hover:text-accent">
                  {postTitle(next, locale)}
                </span>
              </a>
            ) : null}
          </div>
        ) : null}
      </nav>
    </div>
  );
}

export function BlogApp() {
  const locale = useMemo(detectLocale, []);
  const ui = UI[locale];
  const copy = COPY[ui.siteLocale];
  const slug = useMemo(() => currentSlug(locale), [locale]);
  const index = POSTS.findIndex((post) => post.slug === slug);
  const post = index >= 0 ? POSTS[index] : undefined;
  const { release, releaseStatus } = useSiteRelease();
  const alternateHref = blogHref(
    post ? post.slug : "",
    locale === "en" ? "zh" : "en",
  );

  useEffect(() => {
    document.documentElement.lang = ui.htmlLang;
    document.title = post
      ? `${postTitle(post, locale)} · ${ui.titleSuffix}`
      : slug
        ? `${ui.notFound} · ${ui.titleSuffix}`
        : ui.titleSuffix;
  }, [post, slug, locale, ui]);

  useEffect(() => {
    findFragmentTarget()?.scrollIntoView();
  }, [slug]);

  return (
    <div className="flex min-h-screen flex-col">
      <a className="reading-skip-link" href="#blog-content">
        {ui.skipToContent}
      </a>
      <Header
        locale={ui.siteLocale}
        page="home"
        copy={copy}
        currentSection="blog"
        alternateHref={alternateHref}
      />
      <main
        id="blog-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-5 pb-20 pt-24"
      >
        {post ? (
          <PostView post={post} index={index} locale={locale} ui={ui} />
        ) : slug ? (
          <div className="mx-auto w-full max-w-3xl">
            <h1 className="text-3xl font-semibold tracking-tight text-ink">
              {ui.notFound}
            </h1>
            <p className="mt-3 text-base leading-7 text-muted">
              {ui.notFoundLead}
            </p>
            <a
              className="mt-6 inline-block text-sm text-accent underline"
              href={blogHref("", locale)}
            >
              {ui.backToList}
            </a>
          </div>
        ) : (
          <BlogIndex locale={locale} ui={ui} />
        )}
      </main>
      <Footer
        locale={ui.siteLocale}
        copy={copy}
        release={release}
        releaseStatus={releaseStatus}
      />
    </div>
  );
}

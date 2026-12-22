import { useEffect, useMemo } from "react";
import { Header, Footer } from "../editorial/SiteChrome";
import { COPY } from "../editorial/copy";
import { cn } from "../lib/utils";
import { findFragmentTarget } from "../shared/site-navigation";
import { ArticleStarCallout } from "../shared/GitHubStarButton";
import type { BlogPost } from "./types";
import rawContent from "./generated/content.json";

const CONTENT = rawContent as unknown as Record<string, BlogPost>;
const copy = COPY["zh-CN"];

type BlogEntry = BlogPost & { slug: string };

// 按日期倒序，新文章在前。
const POSTS: BlogEntry[] = Object.entries(CONTENT)
  .map(([slug, post]) => ({ slug, ...post }))
  .sort((a, b) => b.date.localeCompare(a.date));

function currentSlug(): string {
  return window.location.pathname
    .replace(/\/index\.html$/, "/")
    .replace(/^\/blog\/?/, "")
    .replace(/\/+$/, "");
}

function blogHref(slug: string): string {
  return `/blog/${slug}/`;
}

function Tags({ tags, className }: { tags: string[]; className?: string }) {
  if (tags.length === 0) return null;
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
    </span>
  );
}

function BlogIndex() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <h1 className="text-[clamp(30px,3.6vw,40px)] font-semibold leading-[1.18] tracking-[-0.025em] text-ink">博客</h1>
      <p className="mt-3 text-base leading-7 text-muted">
        版本更新说明、本地推理技术笔记与功能设计背景。
      </p>
      <ol className="mt-10 border-t border-hairline">
        {POSTS.map((post) => (
          <li key={post.slug} className="border-b border-hairline">
          <a
            href={blogHref(post.slug)}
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
              {post.title}
            </h2>
            {post.description ? (
              <span className="text-sm leading-6 text-muted">
                {post.description}
              </span>
            ) : null}
            <Tags tags={post.tags} className="mt-1" />
            </div>
          </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

function PostView({ post, index }: { post: BlogEntry; index: number }) {
  // POSTS 新在前：上一篇是更早的一篇，下一篇是更新的一篇。
  const prev = POSTS[index + 1];
  const next = POSTS[index - 1];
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
        <Tags tags={post.tags} />
      </div>
      <h1 className="mt-3 text-[clamp(30px,3.6vw,40px)] font-semibold leading-[1.2] tracking-[-0.025em] text-ink">
        {post.title}
      </h1>
      {post.description ? (
        <p className="mt-3 text-base leading-7 text-muted">
          {post.description}
        </p>
      ) : null}
      <article
        className="docs-prose prose mt-10 max-w-none"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
      <ArticleStarCallout locale="zh-CN" copy={copy} />
      <nav
        aria-label="博客文章导航"
        className="mt-14 border-t border-hairline pt-8"
      >
        <a
          href="/blog/"
          className="text-sm text-accent transition-colors duration-200 hover:underline"
        >
          ← 返回博客列表
        </a>
        {prev || next ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <a href={blogHref(prev.slug)} className={card}>
                <span className="text-caption text-muted">上一篇</span>
                <span className="text-sm font-medium text-ink group-hover:text-accent">
                  {prev.title}
                </span>
              </a>
            ) : (
              <span className="hidden sm:block" aria-hidden="true" />
            )}
            {next ? (
              <a href={blogHref(next.slug)} className={cn(card, "sm:text-right")}>
                <span className="text-caption text-muted">下一篇</span>
                <span className="text-sm font-medium text-ink group-hover:text-accent">
                  {next.title}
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
  const slug = useMemo(currentSlug, []);
  const index = POSTS.findIndex((post) => post.slug === slug);
  const post = index >= 0 ? POSTS[index] : undefined;

  useEffect(() => {
    document.documentElement.lang = "zh-CN";
    document.title = post
      ? `${post.title} · 知远博客`
      : slug ? "未找到这篇文章 · 知远博客" : "知远博客";
  }, [post, slug]);

  useEffect(() => {
    findFragmentTarget()?.scrollIntoView();
  }, [slug]);

  return (
    <div className="flex min-h-screen flex-col">
      <a className="reading-skip-link" href="#blog-content">跳至正文</a>
      <Header locale="zh-CN" page="home" copy={copy} currentSection="blog" />
      <main id="blog-content" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-5 pb-20 pt-24">
        {post ? <PostView post={post} index={index} /> : slug ? (
          <div className="mx-auto w-full max-w-3xl">
            <h1 className="text-3xl font-semibold tracking-tight text-ink">未找到这篇文章</h1>
            <p className="mt-3 text-base leading-7 text-muted">此地址没有对应的文章。</p>
            <a className="mt-6 inline-block text-sm text-accent underline" href="/blog/">返回博客列表</a>
          </div>
        ) : <BlogIndex />}
      </main>
      <Footer locale="zh-CN" copy={copy} release={null} releaseStatus="unavailable" />
    </div>
  );
}

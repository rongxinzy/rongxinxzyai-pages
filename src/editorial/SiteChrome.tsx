import { useEffect, useRef, useState } from "react";
import type { SiteLocale, SitePage, SiteRelease } from "../shared/site-types";
import { cn } from "../lib/utils";
import { GITHUB, isEnglish, type EditorialCopy } from "./copy";
import { Icon } from "./icons";

export function Brand({
  home,
  small = false,
}: {
  home: string;
  small?: boolean;
}) {
  const en = home.startsWith("/en");
  return (
    <a
      className="inline-flex shrink-0 items-center gap-2"
      href={home}
      aria-label={en ? "Seriya home" : "知远首页"}
    >
      {en ? (
        <img
          src="/brand/seriya-owl-scarf-logo.jpg"
          width={small ? 32 : 36}
          height={small ? 32 : 36}
          alt=""
          className="size-8 shrink-0 rounded-[10px] object-cover"
        />
      ) : (
        <img
          src="/zhiyuan-logo.svg"
          width={small ? 100 : 132}
          height={24}
          alt=""
          className="h-6 w-auto"
        />
      )}
    </a>
  );
}

function GitHubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.35.96.11-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function Header({
  locale,
  page,
  copy,
  alternateHref,
  currentSection,
}: {
  locale: SiteLocale;
  page: SitePage;
  copy: EditorialCopy;
  alternateHref?: string;
  currentSection?: "docs" | "blog";
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const en = isEnglish(locale);
  const home = en ? "/en/" : "/";
  const enterprise = `${home}enterprise/`;
  const section =
    page === "enterprise"
      ? "enterprise/"
      : page === "roadmap"
        ? "roadmap/"
        : page === "changelog"
          ? "changelog/"
          : "";
  const alternate = alternateHref ?? `${en ? "/" : "/en/"}${section}`;

  useEffect(() => {
    // 迟滞阈值，避免滚动位置在临界点来回抖动触发状态闪烁。
    const onScroll = () =>
      setScrolled((value) =>
        value ? window.scrollY > 8 : window.scrollY > 32,
      );
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const siblings = Array.from(header.current?.parentElement?.children ?? [])
      .filter(
        (element): element is HTMLElement =>
          element instanceof HTMLElement && element !== header.current,
      )
      .map((element) => ({ element, inert: element.inert }));
    siblings.forEach(({ element }) => {
      element.inert = true;
    });
    header.current
      ?.querySelector<HTMLAnchorElement>("#site-navigation a")
      ?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key === "Tab") {
        const controls = Array.from(
          header.current?.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled])",
          ) ?? [],
        ).filter((element) => element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    const outside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    };
    const desktop = window.matchMedia(
      en ? "(min-width: 1280px)" : "(min-width: 768px)",
    );
    const resized = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", close);
    window.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", resized);
    return () => {
      document.body.style.overflow = previousOverflow;
      siblings.forEach(({ element, inert }) => {
        element.inert = inert;
      });
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", resized);
    };
  }, [open, en]);

  const nav = [
    { label: copy.navWorkflow, href: `${home}#workbench` },
    { label: copy.navInference, href: `${home}#models` },
    {
      label: copy.navEnterprise,
      href: enterprise,
      current: page === "enterprise",
    },
    {
      label: copy.navRoadmap,
      href: `${home}roadmap/`,
      current: page === "roadmap" || page === "changelog",
    },
    {
      label: copy.navDocs,
      href: en ? "/en/docs/" : "/docs/",
      current: currentSection === "docs",
    },
    { label: copy.navBlog, href: "/blog/", current: currentSection === "blog" },
  ];

  const downloadClass =
    "header-download inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-1.5 text-[13px] font-medium text-ground transition-[transform,opacity,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

  return (
    <header
      ref={header}
      role={open ? "dialog" : undefined}
      aria-modal={open || undefined}
      aria-label={open ? copy.menu : undefined}
      className="fixed inset-x-0 top-0 z-50"
      onBlur={(event) => {
        if (
          event.relatedTarget instanceof Node &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(false);
      }}
    >
      {/* 栏体布局在两个滚动状态下保持恒定；滚动态暖纸玻璃背板只做 opacity/transform 合成器过渡。 */}
      <div className="mx-auto max-w-7xl px-4 pt-3.5 sm:px-6">
        <div className="relative flex items-center justify-between gap-4 rounded-full px-3.5 py-2 sm:px-5">
          <span
            aria-hidden="true"
            className={cn(
              "glass-chip absolute inset-0 -z-10 rounded-full border border-hairline shadow-[0_12px_36px_rgb(11_13_18/0.06)]",
              "motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              scrolled
                ? "translate-y-0 opacity-100"
                : "pointer-events-none -translate-y-1 scale-[0.99] opacity-0",
            )}
          />
          <div className="flex items-center gap-3">
            <Brand home={home} small />
            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-hairline lg:block"
            />
            <span className="hidden text-micro tracking-[0.04em] text-muted lg:block">
              {copy.brandSub}
            </span>
          </div>
          {/* 英文导航标签更宽，桌面导航到 xl 才展开，以下走汉堡菜单。 */}
          <nav
            className={cn(
              "hidden items-center gap-0.5",
              en ? "xl:flex" : "md:flex",
            )}
            aria-label={copy.menu}
          >
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-1.5 text-[13.5px] font-medium text-muted transition-colors duration-200 ease-out hover:bg-ink/[0.045] hover:text-ink lg:px-3.5",
                  item.current && "bg-ink/[0.06] text-ink",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-muted transition-colors duration-200 ease-out hover:bg-ink/[0.045] hover:text-ink sm:inline-flex"
              href={GITHUB}
              aria-label={copy.star}
            >
              <GitHubIcon size={14} />
              <span>{copy.star}</span>
            </a>
            <a
              className="hidden whitespace-nowrap px-2 py-1 font-mono text-micro font-medium tracking-[0.06em] text-muted transition-colors duration-200 ease-out hover:text-ink sm:block"
              href={alternate}
              lang={en ? "zh-CN" : "en"}
            >
              {en ? "中文" : "EN"}
            </a>
            <a
              className={downloadClass}
              href={`${home}#download`}
              onClick={() => setOpen(false)}
            >
              <Icon name="download" size={14} />
              <span>{copy.headerDownload}</span>
            </a>
            <button
              ref={toggle}
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-full p-2 text-ink transition-[color,background-color,transform] duration-200 ease-out hover:bg-mist active:scale-95 motion-reduce:transition-none",
                en ? "xl:hidden" : "md:hidden",
              )}
              aria-expanded={open}
              aria-controls="site-navigation"
              aria-label={open ? copy.close : copy.menu}
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </div>
      {open ? (
        <div
          id="site-navigation"
          data-lenis-prevent
          className={cn(
            "fixed inset-0 -z-10 flex flex-col gap-8 overflow-y-auto overscroll-contain bg-ground px-6 pb-8 pt-24",
            en ? "xl:hidden" : "md:hidden",
          )}
        >
          <nav aria-label={copy.menu} className="flex shrink-0 flex-col">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                className={cn(
                  "border-b border-hairline py-4 text-xl font-medium text-ink",
                  item.current && "-mx-3 bg-mist px-3",
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto flex shrink-0 flex-col gap-5">
            <a
              className={cn(downloadClass, "justify-center py-3")}
              href={`${home}#download`}
              onClick={() => setOpen(false)}
            >
              <Icon name="download" size={16} />
              <span>{copy.headerDownload}</span>
            </a>
            <div className="flex items-center justify-between text-sm text-muted">
              <a
                className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-ink"
                href={GITHUB}
              >
                <GitHubIcon size={16} />
                <span>{copy.star}</span>
              </a>
              <a
                className="transition-colors duration-200 hover:text-ink"
                href={alternate}
                lang={en ? "zh-CN" : "en"}
                onClick={() => setOpen(false)}
              >
                {en ? "中文" : "EN"}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export function Footer({
  locale,
  copy,
  release,
  releaseStatus,
}: {
  locale: SiteLocale;
  copy: EditorialCopy;
  release: SiteRelease | null;
  releaseStatus: string;
}) {
  const en = isEnglish(locale);
  const home = en ? "/en/" : "/";
  const legalLinks = [
    `${GITHUB}/blob/main/LICENSE`,
    `${GITHUB}/releases`,
    copy.footerBoundary,
  ];
  return (
    <footer className="border-t border-hairline bg-ground text-ink">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <Brand home={home} small />
            <p className="mt-5 max-w-[32ch] text-sm leading-7 text-muted">
              {copy.footerBrand}
            </p>
            <p className="tnum mt-6 inline-flex max-w-full items-center gap-2.5 font-mono text-micro tracking-[0.04em] text-muted">
              <span
                className="size-1.5 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              {release
                ? `v${release.version} ${copy.footerRelease} · ${copy.footerPlatforms}`
                : releaseStatus === "loading"
                  ? copy.loading
                  : `${copy.releaseFallback} · ${copy.footerPlatforms}`}
            </p>
          </div>
          {copy.footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="mb-4 font-mono text-micro font-medium uppercase tracking-[0.14em] text-muted">
                {column.title}
              </h3>
              <div className="flex flex-col gap-1.5">
                {column.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="py-1 text-sm text-ink/80 transition-colors duration-200 hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-hairline pt-8 text-caption text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-2.5">
            {copy.footerLegal.map((label, index) => (
              <span key={label} className="inline-flex items-center gap-2.5">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-ink/25">
                    ·
                  </span>
                ) : null}
                <a
                  href={legalLinks[index]}
                  className="transition-colors duration-200 hover:text-ink"
                >
                  {label}
                </a>
              </span>
            ))}
          </div>
          <p className="tnum">{copy.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

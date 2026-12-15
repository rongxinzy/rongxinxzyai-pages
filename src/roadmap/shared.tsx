import { useEffect, useState } from "react";
import type { EditorialCopy } from "../editorial/copy";
import { GITHUB } from "../editorial/copy";
import { cn } from "../lib/utils";
import type { SiteLocale } from "../shared/site-types";

const STAR_ENDPOINT = "https://api.github.com/repos/rongxinzy/RongxinAI";

export function localized(locale: SiteLocale, zh: string, en?: string) {
  return locale === "en" && en ? en : zh;
}

export function referenceNumber(url: string) {
  const match = /\/(?:pull|issues)\/(\d+)$/.exec(url);
  return match ? match[1] : "";
}

export function formatDate(iso: string, locale: SiteLocale) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match || locale !== "en") return iso;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function GitHubMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.35.96.11-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function GitHubStarButton({ locale, copy }: { locale: SiteLocale; copy: EditorialCopy }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 6000);

    async function loadStars() {
      try {
        const response = await fetch(STAR_ENDPOINT, {
          headers: {
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
          },
          signal: controller.signal,
        });
        if (!response.ok) return;
        const payload: unknown = await response.json();
        if (
          typeof payload === "object" &&
          payload !== null &&
          "stargazers_count" in payload &&
          typeof payload.stargazers_count === "number" &&
          Number.isFinite(payload.stargazers_count) &&
          payload.stargazers_count >= 0
        ) {
          setCount(payload.stargazers_count);
        }
      } catch {
        // The button still opens the repository when the count cannot be loaded.
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void loadStars();
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const label =
    count === null
      ? copy.roadmapStarAria
      : copy.roadmapStarCountAria.replace("{count}", count.toLocaleString(locale));

  return (
    <a
      className="roadmap-star inline-flex shrink-0 items-stretch overflow-hidden rounded-full text-sm font-medium shadow-[0_1px_2px_rgb(9_13_22/0.2),0_8px_24px_rgb(9_13_22/0.12)] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      href={GITHUB}
      aria-label={label}
    >
      <span className="inline-flex items-center gap-2 px-4 py-2.5">
        <GitHubMark />
        {copy.roadmapStar}
      </span>
      {count !== null ? (
        <span className="roadmap-star-count tnum inline-flex items-center px-3.5">
          {count.toLocaleString(locale)}
        </span>
      ) : null}
    </a>
  );
}

export function DesktopSectionHeader({
  locale,
  copy,
  activeTab,
  title,
  lead,
}: {
  locale: SiteLocale;
  copy: EditorialCopy;
  activeTab: "roadmap" | "changelog";
  title: string;
  lead: string;
}) {
  const base = locale === "en" ? "/en" : "";
  const tabs: Array<{ id: "roadmap" | "changelog"; label: string; href: string }> = [
    { id: "roadmap", label: copy.roadmapSwitchLabel, href: `${base}/roadmap/` },
    { id: "changelog", label: copy.changelogSwitchLabel, href: `${base}/changelog/` },
  ];

  return (
    <header>
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-3 font-mono text-micro font-medium uppercase tracking-[0.14em] text-accent">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            {copy.roadmapBadge}
          </p>
          <h1 className="mt-5 text-[clamp(30px,4vw,44px)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
            {title}
          </h1>
        </div>
        <GitHubStarButton locale={locale} copy={copy} />
      </div>
      <div className="mt-5 flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-base leading-7 text-muted">{lead}</p>
        <nav
          aria-label={locale === "en" ? "Roadmap and changelog" : "路线图与更新日志切换"}
          className="inline-flex w-fit shrink-0 items-center rounded-full border border-hairline bg-mist p-1"
        >
          {tabs.map((tab) => {
            const current = tab.id === activeTab;
            return (
              <a
                key={tab.id}
                href={tab.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-1.5 text-caption font-medium transition-colors",
                  current
                    ? "bg-ground text-ink shadow-xs"
                    : "text-muted hover:text-ink",
                )}
              >
                {tab.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

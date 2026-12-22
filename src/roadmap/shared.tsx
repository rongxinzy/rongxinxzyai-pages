import type { EditorialCopy } from "../editorial/copy";
import { cn } from "../lib/utils";
import { GitHubStarButton } from "../shared/GitHubStarButton";
import type { SiteLocale } from "../shared/site-types";

export { GitHubStarButton };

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

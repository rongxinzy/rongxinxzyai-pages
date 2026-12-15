import { useEffect } from "react";
import type { EditorialCopy } from "../editorial/copy";
import { cn } from "../lib/utils";
import { findFragmentTarget } from "../shared/site-navigation";
import type { SiteLocale } from "../shared/site-types";
import roadmapData from "../../data/roadmap/desktop.json";
import type { RoadmapFile, RoadmapItem, RoadmapMilestone } from "./types";
import {
  DesktopSectionHeader,
  formatDate,
  localized,
  referenceNumber,
} from "./shared";

const roadmap = roadmapData as RoadmapFile;

function sortRoadmapItems(items: RoadmapItem[]) {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      if (a.item.done !== b.item.done) return a.item.done ? 1 : -1;
      if (a.item.date === b.item.date) return b.index - a.index;
      return a.item.date < b.item.date ? 1 : -1;
    })
    .map(({ item }) => item);
}

function MilestoneCard({
  milestone,
  locale,
  copy,
}: {
  milestone: RoadmapMilestone;
  locale: SiteLocale;
  copy: EditorialCopy;
}) {
  const items = sortRoadmapItems(milestone.items);
  const done = items.filter((item) => item.done).length;
  const total = items.length;
  const progress = total === 0 ? 0 : done / total;
  const title = localized(locale, milestone.title, milestone.titleEn);
  const completed = total > 0 && done === total;

  return (
    <article
      id={milestone.id}
      className="flex scroll-mt-24 flex-col rounded-2xl border border-hairline bg-ground p-6 md:p-7"
    >
      <header className="flex flex-col gap-4 border-b border-hairline pb-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink md:text-xl">
            {title}
          </h3>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-hairline px-2.5 py-0.5 text-micro font-medium",
              completed ? "text-positive" : "text-accent",
            )}
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                completed ? "bg-positive" : "bg-accent",
              )}
              aria-hidden="true"
            />
            {completed ? copy.roadmapDone : copy.roadmapActive}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
            aria-label={`${title} ${done} / ${total}`}
          >
            <div
              className={cn(
                "roadmap-progress-fill h-full w-full rounded-full motion-reduce:transition-none",
                completed ? "bg-positive" : "bg-accent",
              )}
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <span className="tnum font-mono text-micro text-muted">
            {done}/{total}
          </span>
        </div>
      </header>

      <ul className="mt-5 flex flex-col gap-4">
        {items.map((item) => {
          const number = referenceNumber(item.url);
          const text = localized(locale, item.text, item.textEn);
          return (
            <li key={`${item.url}-${item.date}`}>
              <a
                className="group grid grid-cols-[1.125rem_minmax(0,1fr)] gap-x-3 rounded-lg outline-offset-4"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="mt-1.5 flex justify-center" aria-hidden="true">
                  <span
                    className={cn(
                      "size-2.5 rounded-full border-2",
                      item.done
                        ? "border-positive bg-positive"
                        : "border-accent bg-ground",
                    )}
                  />
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                    <span
                      className={cn(
                        "text-micro font-medium",
                        item.done ? "text-muted" : "text-accent",
                      )}
                    >
                      {item.done ? copy.roadmapDone : copy.roadmapPlanned}
                    </span>
                    <time className="tnum text-micro text-muted" dateTime={item.date}>
                      {formatDate(item.date, locale)}
                    </time>
                    {number ? (
                      <span className="font-mono text-micro text-muted group-hover:text-ink">
                        #{number}
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-ink group-hover:underline">
                    {text}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export function RoadmapPage({ locale, copy }: { locale: SiteLocale; copy: EditorialCopy }) {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      findFragmentTarget()?.scrollIntoView({ behavior: "instant", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [locale]);

  const activeTracks = roadmap.milestones.filter((m) =>
    m.items.some((item) => !item.done),
  );
  const deliveredTracks = roadmap.milestones.filter((m) =>
    m.items.every((item) => item.done),
  );

  return (
    <main id="main" className="site-main bg-ground" tabIndex={-1}>
      <div className="mx-auto max-w-5xl px-5 pb-20 pt-28 md:px-6 md:pt-32">
        <DesktopSectionHeader
          locale={locale}
          copy={copy}
          activeTab="roadmap"
          title={copy.roadmapTitle}
          lead={copy.roadmapLead}
        />

        {activeTracks.length > 0 ? (
          <section className="mt-12" aria-labelledby="roadmap-active-heading">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="roadmap-active-heading"
                className="text-xl font-semibold tracking-[-0.02em] text-ink md:text-2xl"
              >
                {copy.roadmapActiveSection}
              </h2>
              <span className="tnum font-mono text-caption text-muted">
                {activeTracks.length}
              </span>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {activeTracks.map((milestone) => (
                <MilestoneCard
                  key={milestone.id}
                  milestone={milestone}
                  locale={locale}
                  copy={copy}
                />
              ))}
            </div>
          </section>
        ) : null}

        {deliveredTracks.length > 0 ? (
          <section className="mt-14" aria-labelledby="roadmap-delivered-heading">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="roadmap-delivered-heading"
                className="text-xl font-semibold tracking-[-0.02em] text-ink md:text-2xl"
              >
                {copy.roadmapDeliveredSection}
              </h2>
              <span className="tnum font-mono text-caption text-muted">
                {deliveredTracks.length}
              </span>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {deliveredTracks.map((milestone) => (
                <MilestoneCard
                  key={milestone.id}
                  milestone={milestone}
                  locale={locale}
                  copy={copy}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}

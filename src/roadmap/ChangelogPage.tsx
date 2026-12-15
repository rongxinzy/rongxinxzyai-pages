import { useMemo, useState } from "react";
import type { EditorialCopy } from "../editorial/copy";
import { cn } from "../lib/utils";
import type { SiteLocale } from "../shared/site-types";
import changelogData from "../../data/changelog/desktop.json";
import type { RoadmapFile, RoadmapItem } from "./types";
import {
  DesktopSectionHeader,
  formatDate,
  localized,
  referenceNumber,
} from "./shared";

const changelog = changelogData as RoadmapFile;

type FlatEntry = RoadmapItem & {
  areaId: string;
  areaTitle: string;
  areaTitleEn?: string;
};

export function ChangelogPage({
  locale,
  copy,
}: {
  locale: SiteLocale;
  copy: EditorialCopy;
}) {
  const [selectedArea, setSelectedArea] = useState<string>("all");

  const areas = useMemo(
    () =>
      changelog.milestones.map((m) => ({
        id: m.id,
        label: localized(locale, m.title, m.titleEn),
        count: m.items.filter((i) => i.done).length,
      })),
    [locale],
  );

  const allEntries = useMemo<FlatEntry[]>(() => {
    const list: FlatEntry[] = [];
    for (const m of changelog.milestones) {
      for (const item of m.items) {
        if (!item.done) continue;
        list.push({
          ...item,
          areaId: m.id,
          areaTitle: m.title,
          areaTitleEn: m.titleEn,
        });
      }
    }
    return list.sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1));
  }, []);

  const filtered = useMemo(
    () =>
      selectedArea === "all"
        ? allEntries
        : allEntries.filter((entry) => entry.areaId === selectedArea),
    [allEntries, selectedArea],
  );

  const groupedByDate = useMemo(() => {
    const map = new Map<string, FlatEntry[]>();
    for (const entry of filtered) {
      const group = map.get(entry.date);
      if (group) group.push(entry);
      else map.set(entry.date, [entry]);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <main id="main" className="site-main bg-ground" tabIndex={-1}>
      <div className="mx-auto max-w-5xl px-5 pb-20 pt-28 md:px-6 md:pt-32">
        <DesktopSectionHeader
          locale={locale}
          copy={copy}
          activeTab="changelog"
          title={copy.changelogTitle}
          lead={copy.changelogLead}
        />

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label={locale === "en" ? "Filter by area" : "按模块筛选"}
        >
          <button
            type="button"
            onClick={() => setSelectedArea("all")}
            aria-pressed={selectedArea === "all"}
            className={cn(
              "tnum rounded-full border px-3.5 py-1.5 text-caption font-medium transition-colors",
              selectedArea === "all"
                ? "border-ink bg-ink text-ground"
                : "border-hairline bg-ground text-muted hover:text-ink",
            )}
          >
            {copy.changelogAll} · {allEntries.length}
          </button>
          {areas.map((area) => {
            const active = selectedArea === area.id;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setSelectedArea(area.id)}
                aria-pressed={active}
                className={cn(
                  "tnum rounded-full border px-3.5 py-1.5 text-caption font-medium transition-colors",
                  active
                    ? "border-ink bg-ink text-ground"
                    : "border-hairline bg-ground text-muted hover:text-ink",
                )}
              >
                {area.label} · {area.count}
              </button>
            );
          })}
        </div>

        <div className="mt-10 divide-y divide-hairline border-y border-hairline">
          {groupedByDate.map(([date, entries]) => (
            <section
              key={date}
              className="grid gap-4 py-8 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8"
            >
              <div>
                <time
                  dateTime={date}
                  className="tnum sticky top-28 inline-block font-mono text-caption font-medium text-ink"
                >
                  {formatDate(date, locale)}
                </time>
              </div>
              <ul className="flex flex-col gap-5">
                {entries.map((entry) => {
                  const number = referenceNumber(entry.url);
                  const text = localized(locale, entry.text, entry.textEn);
                  const areaLabel = localized(
                    locale,
                    entry.areaTitle,
                    entry.areaTitleEn,
                  );
                  return (
                    <li key={`${entry.url}-${entry.date}`}>
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-lg outline-offset-4"
                      >
                        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="rounded-md border border-hairline bg-mist px-2 py-0.5 text-micro font-medium text-muted">
                            {areaLabel}
                          </span>
                          {number ? (
                            <span className="font-mono text-micro text-accent group-hover:underline">
                              #{number}
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-2 block text-sm leading-6 text-ink group-hover:underline md:text-base md:leading-7">
                          {text}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

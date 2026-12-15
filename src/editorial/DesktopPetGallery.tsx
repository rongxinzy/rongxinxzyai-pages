import { useRef, useState, type KeyboardEvent } from "react";
import type { SiteLocale } from "../shared/site-types";
import type { EditorialCopy, PetStateId } from "./copy";
import { Icon } from "./icons";
import { SectionHead } from "./SectionHead";
import { cn } from "../lib/utils";
import "./desktop-pet-gallery.css";

const BLOG_CHARACTERS = "/blog/2026-10-24-desktop-pet-characters/";
const BLOG_XIAOYUAN = "/blog/2026-10-19-xiaoyuan/";

const STATE_TONE: Record<
  PetStateId,
  { dot: string; text: string; pillBorder: string }
> = {
  idle: {
    dot: "bg-muted/60",
    text: "text-muted",
    pillBorder: "border-hairline",
  },
  running: {
    dot: "bg-accent",
    text: "text-accent",
    pillBorder: "border-accent/25",
  },
  confirm: {
    dot: "bg-caution",
    text: "text-caution",
    pillBorder: "border-caution/30",
  },
  done: {
    dot: "bg-positive",
    text: "text-positive",
    pillBorder: "border-positive/30",
  },
};

export function DesktopPetGallery({
  copy,
  locale,
}: {
  copy: EditorialCopy;
  locale: SiteLocale;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeState, setActiveState] = useState<PetStateId>("running");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const pets = copy.petsItems;
  const activePet = pets[activeIndex] ?? pets[0];
  const stateObj =
    copy.petsStates.find((s) => s.id === activeState) ?? copy.petsStates[0];
  const tone = STATE_TONE[stateObj.id];

  function selectIndex(next: number) {
    const wrapped = (next + pets.length) % pets.length;
    setActiveIndex(wrapped);
    tabRefs.current[wrapped]?.focus();
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectIndex(index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectIndex(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectIndex(pets.length - 1);
    }
  }

  const specimenNumber = String(activeIndex + 1).padStart(2, "0");
  const totalNumber = String(pets.length).padStart(2, "0");

  return (
    <section
      id="companions"
      aria-labelledby="companions-title"
      className="mx-auto max-w-7xl px-6"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHead
          id="companions-title"
          overline={copy.petsOverline}
          title={copy.petsTitle}
          lead={copy.petsLead}
        />
        <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-hairline bg-ground px-4 py-2 text-caption text-muted">
          <Icon name="shield-check" size={16} className="text-accent" />
          {copy.petsAssurance}
        </span>
      </div>

      <div className="mt-12 overflow-hidden rounded-2xl border border-hairline bg-ground">
        <div className="grid lg:grid-cols-12">
          {/* Left: Specimen stage */}
          <div className="pet-stage-surface flex flex-col justify-between p-5 sm:p-6 md:p-8 lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <span className="tnum font-mono text-micro font-medium tracking-[0.1em] text-ink">
                {specimenNumber}
                <span className="text-muted"> / {totalNumber}</span>
              </span>
              <span className="tnum font-mono text-micro uppercase tracking-[0.08em] text-muted">
                {copy.petsStageMeta}
              </span>
            </div>

            <div
              role="tabpanel"
              id={`pet-panel-${activePet.id}`}
              aria-labelledby={`pet-tab-${activePet.id}`}
              className="relative flex min-h-[264px] flex-col items-center justify-center py-6 sm:min-h-[292px]"
            >
              {/* Status bubble slot: fixed height prevents layout jump when toggling idle */}
              <div className="mb-3 flex h-8 items-center justify-center">
                {stateObj.bubble ? (
                  <span
                    className={cn(
                      "glass-chip inline-flex items-center gap-2 rounded-full border px-3 py-1 text-micro font-medium transition-colors",
                      tone.pillBorder,
                      tone.text,
                    )}
                  >
                    <span
                      className={cn("size-1.5 rounded-full", tone.dot)}
                      aria-hidden="true"
                    />
                    {stateObj.bubble}
                  </span>
                ) : (
                  <span
                    className="font-mono text-micro text-muted/70"
                    aria-hidden="true"
                  >
                    —
                  </span>
                )}
              </div>

              <div
                key={activePet.id}
                className="pet-sprite-enter relative flex flex-col items-center"
              >
                <div className="pet-sprite-float">
                  <img
                    src={`/desktop-pets/${activePet.id}.webp`}
                    alt={
                      locale === "en"
                        ? `${activePet.name} (${activePet.species})`
                        : `${activePet.name}·${activePet.species}`
                    }
                    width={320}
                    height={320}
                    decoding="async"
                    className="h-44 w-44 select-none object-contain sm:h-52 sm:w-52"
                  />
                </div>
                <div
                  className="pet-stage-shadow -mt-2 h-3.5 w-32 rounded-full"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-hairline pt-4">
              <span
                className="inline-flex min-w-0 items-center gap-2 text-caption text-ink"
                aria-live="polite"
              >
                <span
                  className={cn("size-1.5 shrink-0 rounded-full", tone.dot)}
                  aria-hidden="true"
                />
                <span className="truncate font-medium">{activePet.name}</span>
                <span className="text-muted" aria-hidden="true">
                  ·
                </span>
                <span className="truncate text-muted">{stateObj.traySuffix}</span>
              </span>
              <span className="tnum shrink-0 font-mono text-micro text-muted">
                {activePet.accessory}
              </span>
            </div>
          </div>

          {/* Right: Editorial dossier */}
          <div className="flex flex-col border-t border-hairline p-6 md:p-8 lg:col-span-7 lg:border-t-0 lg:border-l">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-2xl font-semibold tracking-tight text-ink">
                  {activePet.name}
                </h3>
                <span className="inline-flex items-center rounded-md border border-hairline bg-mist px-2 py-0.5 font-mono text-micro text-ink">
                  {activePet.species}
                </span>
              </div>
              <span className="font-mono text-micro text-muted">
                {activePet.origin}
              </span>
            </div>

            <p className="mt-4 max-w-[54ch] text-base leading-7 text-muted">
              {activePet.summary}
            </p>

            {/* Interactive task-state projection preview */}
            <div className="mt-7 rounded-xl bg-mist p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-micro font-medium uppercase tracking-[0.12em] text-muted">
                  {copy.petsStateLabel}
                </span>
                <div
                  role="group"
                  aria-label={copy.petsStateLabel}
                  className="inline-flex flex-wrap gap-1 rounded-lg border border-hairline bg-ground p-0.5"
                >
                  {copy.petsStates.map((item) => {
                    const selected = item.id === activeState;
                    const itemTone = STATE_TONE[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveState(item.id)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-micro font-medium transition-colors",
                          selected
                            ? "bg-mist text-ink"
                            : "text-muted hover:text-ink",
                        )}
                      >
                        <span
                          className={cn("size-1.5 rounded-full", itemTone.dot)}
                          aria-hidden="true"
                        />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="mt-3 text-caption leading-6 text-muted">
                {copy.petsStateHint}
              </p>
            </div>

            {/* Factual boundary specs */}
            <dl className="mt-auto grid grid-cols-1 gap-x-6 gap-y-4 pt-7 sm:grid-cols-3">
              {copy.petsSpecs.map((spec) => (
                <div key={spec.key} className="border-t border-hairline pt-3">
                  <dt className="text-micro text-muted">{spec.key}</dt>
                  <dd className="mt-1 text-caption font-medium leading-snug text-ink">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-hairline pt-4">
              <a
                href={BLOG_CHARACTERS}
                className="inline-flex items-center gap-1 text-caption font-medium text-accent hover:underline"
              >
                {copy.petsBlogLink}
                <Icon name="arrow-forward" size={14} />
              </a>
              <a
                href={BLOG_XIAOYUAN}
                className="inline-flex items-center gap-1 text-caption font-medium text-muted transition-colors hover:text-ink hover:underline"
              >
                {copy.petsOriginLink}
                <Icon name="arrow-forward" size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom: 7-companion interactive roster */}
        <div
          role="tablist"
          aria-label={copy.petsRosterLabel}
          className="grid grid-cols-4 border-t border-hairline bg-mist sm:grid-cols-7"
        >
          {pets.map((pet, index) => {
            const selected = index === activeIndex;
            const num = String(index + 1).padStart(2, "0");
            return (
              <button
                key={pet.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`pet-tab-${pet.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`pet-panel-${pet.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "group relative flex flex-col items-center gap-1.5 border-r border-b border-hairline px-2 py-3.5 text-center transition-colors focus-visible:z-10 sm:border-b-0 sm:px-3 sm:py-4",
                  index === 3 && "border-r-0 sm:border-r",
                  index === pets.length - 1 && "border-r-0",
                  index >= 4 && "border-b-0",
                  selected
                    ? "bg-ground text-ink"
                    : "bg-transparent text-muted hover:bg-ground/60 hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-0.5 transition-colors",
                    selected ? "bg-accent" : "bg-transparent",
                  )}
                  aria-hidden="true"
                />
                <span className="tnum hidden font-mono text-micro text-muted/80 sm:block">
                  {num}
                </span>
                <img
                  src={`/desktop-pets/${pet.id}.webp`}
                  alt=""
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "h-11 w-11 object-contain transition-transform duration-200 sm:h-12 sm:w-12",
                    selected
                      ? "scale-105"
                      : "opacity-80 group-hover:scale-105 group-hover:opacity-100",
                  )}
                />
                <span
                  className={cn(
                    "text-caption leading-tight",
                    selected ? "font-semibold text-ink" : "font-medium",
                  )}
                >
                  {pet.name}
                </span>
                <span className="hidden text-micro leading-tight text-muted md:block">
                  {pet.species}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

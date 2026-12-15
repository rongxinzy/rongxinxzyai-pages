import { useRef, useState, type KeyboardEvent } from "react";
import type { SiteLocale } from "../shared/site-types";
import type { EditorialCopy, PetStateId } from "./copy";
import { Icon } from "./icons";
import { SectionHead } from "./SectionHead";
import { cn } from "../lib/utils";
import "./desktop-pet-gallery.css";

const BLOG_CHARACTERS = "/blog/2026-10-24-desktop-pet-characters/";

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

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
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

  return (
    <section
      id="companions"
      aria-labelledby="companions-title"
      className="mx-auto max-w-7xl px-6"
    >
      <SectionHead
        id="companions-title"
        overline={copy.petsOverline}
        title={copy.petsTitle}
        lead={copy.petsLead}
      />

      <div className="mt-12 overflow-hidden rounded-2xl border border-hairline bg-ground">
        <div className="grid lg:grid-cols-12">
          {/* Left: Specimen stage */}
          <div
            role="tabpanel"
            id={`pet-panel-${activePet.id}`}
            aria-labelledby={`pet-tab-${activePet.id}`}
            className="pet-stage-surface flex min-h-[320px] flex-col items-center justify-between px-6 py-8 sm:min-h-[360px] sm:py-10 lg:col-span-5"
          >
            {/* Fixed-height status bubble slot prevents layout jump on idle */}
            <div className="flex h-8 items-center justify-center">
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
              ) : null}
            </div>

            <div
              key={activePet.id}
              className="pet-sprite-enter relative my-4 flex flex-col items-center"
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
                  className="h-48 w-48 select-none object-contain sm:h-56 sm:w-56"
                />
              </div>
              <div
                className="pet-stage-shadow -mt-2 h-3.5 w-32 rounded-full"
                aria-hidden="true"
              />
            </div>

            <p
              className="inline-flex items-center gap-2 text-micro text-muted"
              aria-live="polite"
            >
              <span
                className={cn("size-1.5 shrink-0 rounded-full", tone.dot)}
                aria-hidden="true"
              />
              <span>{stateObj.traySuffix}</span>
            </p>
          </div>

          {/* Right: Calm editorial dossier */}
          <div className="flex flex-col justify-between border-t border-hairline p-7 sm:p-9 lg:col-span-7 lg:border-t-0 lg:border-l lg:p-11">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-2xl font-semibold tracking-tight text-ink md:text-[26px]">
                  {activePet.name}
                </h3>
                <span className="text-caption text-muted">
                  {activePet.species}
                </span>
              </div>

              <p className="mt-4 max-w-[48ch] text-base leading-7 text-muted">
                {activePet.summary}
              </p>

              {/* Inline 4-state switcher */}
              <div className="mt-8 border-t border-hairline pt-6">
                <span className="block font-mono text-micro uppercase tracking-[0.12em] text-muted">
                  {copy.petsStateLabel}
                </span>
                <div
                  role="group"
                  aria-label={copy.petsStateLabel}
                  className="mt-3 flex flex-wrap gap-1.5"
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
                          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-caption font-medium transition-colors",
                          selected
                            ? "border-ink/15 bg-mist text-ink"
                            : "border-transparent text-muted hover:bg-mist/60 hover:text-ink",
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
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-hairline pt-5">
              <p className="text-caption text-muted">{copy.petsAssurance}</p>
              <a
                href={BLOG_CHARACTERS}
                className="inline-flex items-center gap-1 text-caption font-medium text-accent hover:underline"
              >
                {copy.petsBlogLink}
                <Icon name="arrow-forward" size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom: Refined 7-companion selector strip */}
        <div
          role="tablist"
          aria-label={copy.petsRosterLabel}
          className="grid grid-cols-4 border-t border-hairline bg-mist/60 sm:grid-cols-7"
        >
          {pets.map((pet, index) => {
            const selected = index === activeIndex;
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
                  "group relative flex flex-col items-center gap-1.5 px-2 py-4 text-center transition-colors focus-visible:z-10 sm:px-3",
                  selected
                    ? "bg-ground text-ink"
                    : "text-muted hover:bg-ground/60 hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none absolute inset-x-4 top-0 h-0.5 rounded-full transition-colors",
                    selected ? "bg-accent" : "bg-transparent",
                  )}
                  aria-hidden="true"
                />
                <img
                  src={`/desktop-pets/${pet.id}.webp`}
                  alt=""
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "h-10 w-10 object-contain transition-transform duration-200 sm:h-11 sm:w-11",
                    selected
                      ? "scale-105"
                      : "opacity-75 group-hover:scale-105 group-hover:opacity-100",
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
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

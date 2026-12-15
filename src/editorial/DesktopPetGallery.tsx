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
  const specimenNum = String(activeIndex + 1).padStart(2, "0");
  const totalNum = String(pets.length).padStart(2, "0");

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
      className="bg-ground py-28 md:py-44"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          id="companions-title"
          overline={copy.petsOverline}
          title={copy.petsTitle}
          lead={copy.petsLead}
        />

        {/* Open 12-column architectural exhibition spread — zero outer box */}
        <div className="mt-12 grid items-center gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Left (6 cols): Open Specimen Plinth */}
          <div
            role="tabpanel"
            id={`pet-panel-${activePet.id}`}
            aria-labelledby={`pet-tab-${activePet.id}`}
            className="pet-exhibit-stage relative flex min-h-[320px] flex-col items-center justify-between py-4 sm:min-h-[370px] md:min-h-[390px] lg:col-span-6"
          >
            {/* Subtle museum spotlight wash on warm gallery paper */}
            <div
              className="pet-plinth-halo pointer-events-none absolute inset-0 m-auto h-[300px] w-[300px] rounded-full sm:h-[360px] sm:w-[360px]"
              aria-hidden="true"
            />

            {/* Monumental architectural numeral anchored asymmetrically behind the specimen */}
            <span
              className="pet-exhibit-numeral tnum pointer-events-none absolute top-4 left-2 select-none font-serif text-[clamp(110px,14vw,180px)] font-normal leading-none tracking-[-0.04em] sm:top-2 sm:left-6 md:left-8"
              aria-hidden="true"
            >
              {specimenNum}
            </span>

            {/* Fixed-height live state bubble slot prevents layout jump on idle */}
            <div className="relative z-10 flex h-9 items-center justify-center">
              {stateObj.bubble ? (
                <span
                  className={cn(
                    "glass-chip inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-micro font-medium tracking-[0.02em] transition-colors",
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

            {/* Floating companion specimen + soft elliptical floor shadow */}
            <div
              key={activePet.id}
              className="pet-sprite-enter relative z-10 my-4 flex flex-col items-center"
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
                  className="h-60 w-60 select-none object-contain sm:h-[264px] sm:w-[264px] md:h-[280px] md:w-[280px]"
                />
              </div>
              <div
                className="pet-stage-shadow pet-shadow-breathe -mt-3 h-4 w-40 rounded-full sm:w-44"
                aria-hidden="true"
              />
            </div>

            {/* Quiet plinth live status caption */}
            <p
              className="relative z-10 inline-flex items-center gap-2 font-mono text-micro tracking-[0.04em] text-muted"
              aria-live="polite"
            >
              <span
                className={cn("size-1.5 shrink-0 rounded-full", tone.dot)}
                aria-hidden="true"
              />
              <span>{stateObj.traySuffix}</span>
            </p>
          </div>

          {/* Right (6 cols): Frameless Gallery Wall Plaque */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:pl-6">
            <div>
              <p className="tnum font-mono text-micro uppercase tracking-[0.14em] text-muted">
                {specimenNum} / {totalNum}
                <span className="mx-2 text-ink/25" aria-hidden="true">
                  ·
                </span>
                {activePet.accessory}
              </p>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-serif text-4xl font-normal leading-[1.1] tracking-[-0.02em] text-ink md:text-5xl">
                  {activePet.name}
                </h3>
                <span className="text-base font-normal tracking-[0.02em] text-muted md:text-lg">
                  {activePet.species}
                </span>
              </div>

              <p className="mt-6 max-w-[44ch] text-base leading-[1.8] text-muted md:text-[17px]">
                {activePet.summary}
              </p>

              {/* Unboxed horizontal 4-state projection switcher */}
              <div className="mt-9 border-t border-hairline pt-7">
                <span className="block font-mono text-micro uppercase tracking-[0.14em] text-muted">
                  {copy.petsStateLabel}
                </span>
                <div
                  role="group"
                  aria-label={copy.petsStateLabel}
                  className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-hairline"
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
                          "group relative -mb-px inline-flex items-center gap-2 pb-3 text-caption transition-colors",
                          selected
                            ? "font-medium text-ink"
                            : "text-muted hover:text-ink",
                        )}
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full transition-opacity",
                            itemTone.dot,
                            selected
                              ? "opacity-100"
                              : "opacity-60 group-hover:opacity-100",
                          )}
                          aria-hidden="true"
                        />
                        {item.label}
                        <span
                          className={cn(
                            "pointer-events-none absolute inset-x-0 bottom-0 h-[2px] transition-colors",
                            selected
                              ? "bg-ink"
                              : "bg-transparent group-hover:bg-ink/20",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <p className="text-caption text-muted">{copy.petsAssurance}</p>
              <a
                href={BLOG_CHARACTERS}
                className="group inline-flex items-center gap-1.5 text-caption font-medium text-accent transition-colors hover:text-ink"
              >
                {copy.petsBlogLink}
                <Icon
                  name="arrow-forward"
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom: Curated frameless 7-companion plinth strip */}
        <div
          role="tablist"
          aria-label={copy.petsRosterLabel}
          className="mt-12 grid grid-cols-4 border-t border-hairline sm:grid-cols-7 md:mt-16"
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
                  "group relative flex flex-col items-center gap-2.5 px-2 pt-6 pb-4 text-center transition-colors focus-visible:z-10 sm:px-3",
                  selected ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none absolute inset-x-3 top-0 h-[2px] -translate-y-px transition-colors",
                    selected
                      ? "bg-ink"
                      : "bg-transparent group-hover:bg-ink/20",
                  )}
                  aria-hidden="true"
                />
                <img
                  src={`/desktop-pets/${pet.id}.webp`}
                  alt=""
                  width={112}
                  height={112}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "h-12 w-12 object-contain transition-all duration-300 ease-out motion-reduce:transform-none sm:h-14 sm:w-14",
                    selected
                      ? "-translate-y-1.5 opacity-100"
                      : "opacity-65 group-hover:-translate-y-1.5 group-hover:opacity-100",
                  )}
                />
                <span
                  className={cn(
                    "text-caption leading-tight transition-colors",
                    selected ? "font-semibold text-ink" : "font-normal",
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

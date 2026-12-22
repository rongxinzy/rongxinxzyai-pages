import { useRef, useState, type KeyboardEvent } from "react";
import type { SiteLocale } from "../shared/site-types";
import type { EditorialCopy } from "./copy";
import { Icon } from "./icons";
import { cn } from "../lib/utils";
import "./desktop-pet-gallery.css";

const BLOG_CHARACTERS_SLUG = "2026-10-24-desktop-pet-characters";

export function DesktopPetGallery({
  copy,
  locale,
}: {
  copy: EditorialCopy;
  locale: SiteLocale;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const pets = copy.petsItems;
  const activePet = pets[activeIndex] ?? pets[0];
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
      className="pet-interlude border-b border-hairline bg-ground py-14 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left (4 cols): quiet interlude heading & single-sentence note */}
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2.5 font-mono text-micro font-medium uppercase tracking-[0.16em] text-accent">
              <span
                className="h-px w-4 shrink-0 bg-accent/50"
                aria-hidden="true"
              />
              <span>{copy.petsOverline}</span>
            </p>

            <h2
              id="companions-title"
              className="mt-3 text-xl font-semibold tracking-tight text-ink md:text-2xl"
            >
              {copy.petsTitle}
            </h2>

            <p className="mt-2.5 max-w-[36ch] text-sm leading-[1.7] text-muted">
              {copy.petsLead}
            </p>

            <a
              href={
                locale === "en"
                  ? `/en/blog/${BLOG_CHARACTERS_SLUG}/`
                  : `/blog/${BLOG_CHARACTERS_SLUG}/`
              }
              className="group mt-4 inline-flex items-center gap-1.5 text-caption font-medium text-accent transition-colors hover:text-ink"
            >
              <span>{copy.petsBlogLink}</span>
              <Icon
                name="arrow-forward"
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </a>
          </div>

          {/* Right (8 cols): airy horizontal 7-pet strip + understated inline caption */}
          <div className="min-w-0 lg:col-span-8">
            <div
              role="tablist"
              aria-label={copy.petsRosterLabel}
              className="grid grid-cols-4 gap-y-2 border-b border-hairline sm:grid-cols-7"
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
                    onFocus={() => setActiveIndex(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={cn(
                      "pet-tab group relative flex flex-col items-center px-1.5 pt-2 pb-4 text-center transition-colors focus-visible:z-10 sm:px-2",
                      selected ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    <span className="relative flex flex-col items-center">
                      <img
                        src={`/desktop-pets/${pet.id}.webp`}
                        alt=""
                        width={128}
                        height={128}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          "h-14 w-14 select-none object-contain transition-all duration-200 ease-out motion-reduce:transform-none md:h-16 md:w-16",
                          selected
                            ? "-translate-y-1 opacity-100"
                            : "opacity-80 group-hover:-translate-y-1 group-hover:opacity-100",
                        )}
                      />
                      <span
                        className={cn(
                          "pet-strip-shadow -mt-1 h-1.5 w-9 rounded-full transition-opacity duration-200",
                          selected
                            ? "opacity-100"
                            : "opacity-55 group-hover:opacity-90",
                        )}
                        aria-hidden="true"
                      />
                    </span>

                    <span
                      className={cn(
                        "mt-2 text-caption leading-tight transition-colors",
                        selected ? "font-semibold text-ink" : "font-medium",
                      )}
                    >
                      {pet.name}
                    </span>

                    <span className="mt-0.5 text-micro leading-snug text-muted">
                      {pet.species}
                    </span>

                    <span
                      data-selected={selected ? "true" : "false"}
                      className={cn(
                        "pet-tab-rule pointer-events-none absolute inset-x-2 -bottom-px h-[2px] transition-colors",
                        selected ? "bg-accent" : "bg-transparent",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`pet-panel-${activePet.id}`}
              aria-labelledby={`pet-tab-${activePet.id}`}
              aria-live="polite"
              className="flex items-baseline justify-between gap-4 pt-3.5"
            >
              <p
                key={activePet.id}
                className="pet-caption-enter text-caption leading-relaxed text-muted"
              >
                <span className="font-medium text-ink">{activePet.name}</span>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span>{activePet.species}</span>
                <span className="mx-2 text-ink/30" aria-hidden="true">
                  —
                </span>
                <span>{activePet.summary}</span>
              </p>
              <span
                className="tnum hidden shrink-0 font-mono text-micro text-muted sm:inline"
                aria-hidden="true"
              >
                {specimenNum}/{totalNum}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

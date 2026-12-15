import type { EditorialCopy } from "./copy";
import { SectionHead } from "./SectionHead";
import { cn } from "../lib/utils";

const STATUS_META = {
  installed: { dot: "bg-positive", text: "text-positive" },
  fetch: { dot: "bg-muted/60", text: "text-muted" },
} as const;

type ModelCard = EditorialCopy["modelCards"][number];

function StatusMark({ card }: { card: ModelCard }) {
  const status = STATUS_META[card.status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-micro font-medium",
        status.text,
      )}
    >
      <span className={cn("size-1.5 rounded-full", status.dot)} aria-hidden="true" />
      {card.statusText}
    </span>
  );
}

export function Models({ copy }: { copy: EditorialCopy }) {
  const [featured, ...rest] = copy.modelCards;

  return (
    <section
      className="mx-auto max-w-7xl px-6"
      id="models"
      aria-labelledby="models-title"
    >
      <SectionHead
        id="models-title"
        overline={copy.modelsOverline}
        title={copy.modelsTitle}
        lead={copy.modelsLead}
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-12">
        {/* Flagship model card: installed & running with understated read-only telemetry strip */}
        <article className="flex flex-col rounded-2xl border border-hairline bg-ground p-7 md:p-9 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <span className="tnum font-mono text-caption font-medium text-ink">
              {featured.chip}
            </span>
            <StatusMark card={featured} />
          </div>

          <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink md:text-[26px]">
            {featured.title}
          </h3>
          <p className="mt-3 max-w-[48ch] text-base leading-7 text-muted">
            {featured.desc}
          </p>

          {/* Understated read-only memory & context summary strip (no nested box) */}
          <div className="mt-9 border-t border-hairline pt-6 lg:mt-auto lg:pt-7">
            <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-caption text-muted">
                    {copy.monitorLabel}
                  </span>
                  <span className="tnum font-mono text-caption text-ink">
                    {copy.monitorValue}
                  </span>
                </div>
                <div
                  className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-ink/10"
                  aria-hidden="true"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                    style={{ width: "57%" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-caption text-muted">
                    {copy.benchTitle}
                  </span>
                  <span className="tnum font-mono text-caption text-ink">
                    {copy.benchCurrent}
                  </span>
                </div>
                <div
                  className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-ink/10"
                  aria-hidden="true"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                    style={{ width: "25%" }}
                  />
                </div>
              </div>
            </div>

            <p className="tnum mt-4 font-mono text-micro text-muted">
              <span className="text-ink">{copy.benchFlag}</span>
              {" · "}
              {copy.benchMax}
            </p>
          </div>

          <dl className="mt-7 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-hairline pt-5 sm:grid-cols-3">
            {featured.specs.map((spec) => (
              <div key={spec.key}>
                <dt className="text-micro text-muted">{spec.key}</dt>
                <dd className="tnum mt-1 font-mono text-caption text-ink">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </article>

        {/* Companion model cards */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {rest.map((card) => (
            <article
              key={card.chip}
              className="flex flex-1 flex-col rounded-2xl border border-hairline bg-ground p-7 md:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="tnum font-mono text-caption font-medium text-ink">
                  {card.chip}
                </span>
                <StatusMark card={card} />
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                {card.title}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-muted">
                {card.desc}
              </p>

              <dl className="mt-auto grid grid-cols-1 gap-x-5 gap-y-3 border-t border-hairline pt-5 sm:grid-cols-3">
                {card.specs.map((spec) => (
                  <div key={spec.key}>
                    <dt className="text-micro text-muted">{spec.key}</dt>
                    <dd className="tnum mt-1 font-mono text-caption text-ink">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-micro leading-relaxed text-muted">
        {copy.modelsNote}
      </p>
    </section>
  );
}

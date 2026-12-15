import type { EditorialCopy } from "./copy";
import { Icon } from "./icons";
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
      <span className={cn("size-1.5 rounded-full", status.dot)} />
      {card.statusText}
    </span>
  );
}

function ModelChip({ children }: { children: string }) {
  return (
    <span className="tnum inline-flex items-center rounded-md border border-hairline bg-mist px-2 py-0.5 font-mono text-micro text-ink">
      {children}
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

      <div className="mt-12 grid gap-4 lg:grid-cols-12">
        {/* 主模型：已安装、正在运行，承载显存读数。 */}
        <article className="flex flex-col rounded-2xl border border-hairline bg-white p-6 md:p-8 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <ModelChip>{featured.chip}</ModelChip>
            <StatusMark card={featured} />
          </div>
          <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink md:text-2xl">
            {featured.title}
          </h3>
          <p className="mt-3 max-w-[46ch] text-base leading-7 text-muted lg:mb-8">
            {featured.desc}
          </p>

          <div className="mt-8 grid gap-6 rounded-xl bg-mist p-5 sm:grid-cols-2 sm:gap-8 lg:mt-auto">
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
                className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                  style={{ width: "26%" }}
                />
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 text-micro font-medium text-positive">
                <span className="size-1.5 rounded-full bg-positive" />
                {copy.monitorState}
              </span>
            </div>
            {/* 上下文长度：只读读数，不画可拖动的滑块。 */}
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
                className="relative mt-3 h-1.5 rounded-full bg-ink/10"
                aria-hidden="true"
              >
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-accent-2"
                  style={{ width: "12.5%" }}
                />
              </div>
              <span className="tnum mt-3 block font-mono text-micro text-muted">
                {copy.benchMax}
              </span>
            </div>
            <p className="flex items-start gap-2 border-t border-hairline pt-4 text-caption leading-6 text-muted sm:col-span-2">
              <Icon
                name="memory"
                size={16}
                className="mt-0.5 shrink-0 text-accent"
              />
              <span>
                <span className="font-medium text-ink">{copy.benchFlag}</span>
                {" · "}
                {copy.benchNote}
              </span>
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-x-6 gap-y-4 pt-6 sm:grid-cols-3">
            {featured.specs.map((spec) => (
              <div key={spec.key} className="border-t border-hairline pt-3">
                <dt className="text-caption text-muted">{spec.key}</dt>
                <dd className="tnum mt-1 font-mono text-sm text-ink">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </article>

        <div className="grid gap-4 lg:col-span-5">
          {rest.map((card) => (
            <article
              key={card.chip}
              className="flex flex-col rounded-2xl border border-hairline bg-white p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <ModelChip>{card.chip}</ModelChip>
                <StatusMark card={card} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {card.desc}
              </p>
              <dl className="mt-auto grid grid-cols-1 gap-x-5 gap-y-3 pt-5 sm:grid-cols-3">
                {card.specs.map((spec) => (
                  <div key={spec.key} className="border-t border-hairline pt-3">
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

      <p className="mt-5 max-w-3xl text-micro leading-relaxed text-muted">
        {copy.modelsNote}
      </p>
    </section>
  );
}

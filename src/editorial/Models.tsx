import { useRef, useState, type KeyboardEvent } from "react";
import type { EditorialCopy } from "./copy";
import { SectionHead } from "./SectionHead";
import { cn } from "../lib/utils";

type ModelCard = EditorialCopy["modelCards"][number];

type ModelSpecimenMeta = {
  index: string;
  activeParams: string;
  totalParams: string;
  activePercentText: string;
  activeCells: number;
  memoryRatio: number;
  memoryPercentText: string;
  contextRatio: number;
  contextReadout: string;
  archZh: string;
  archEn: string;
};

const TOTAL_EXPERT_CELLS = 24;

const MODEL_SPECIMENS: readonly ModelSpecimenMeta[] = [
  {
    index: "01",
    activeParams: "3B",
    totalParams: "35B",
    activePercentText: "8.6%",
    activeCells: 2,
    memoryRatio: 0.57,
    memoryPercentText: "57%",
    contextRatio: 0.25,
    contextReadout: "32K / 128K",
    archZh: "稀疏 MOE · 激活 / 总参数",
    archEn: "SPARSE MOE · ACTIVE / TOTAL",
  },
  {
    index: "02",
    activeParams: "4B",
    totalParams: "26B",
    activePercentText: "15.4%",
    activeCells: 4,
    memoryRatio: 0.28,
    memoryPercentText: "28%",
    contextRatio: 1,
    contextReadout: "128K MAX",
    archZh: "视觉语言 MOE · 激活 / 总参数",
    archEn: "VISION MOE · ACTIVE / TOTAL",
  },
  {
    index: "03",
    activeParams: "2.5B",
    totalParams: "15B",
    activePercentText: "16.7%",
    activeCells: 4,
    memoryRatio: 0.19,
    memoryPercentText: "19%",
    contextRatio: 0.5,
    contextReadout: "64K MAX",
    archZh: "轻量 MOE · 激活 / 总参数",
    archEn: "COMPACT MOE · ACTIVE / TOTAL",
  },
];

const MEMORY_SCALE_TICKS = ["0", "16G", "32G", "48G", "64G"] as const;

const STATUS_META = {
  installed: { dot: "bg-positive", text: "text-positive" },
  fetch: { dot: "bg-accent", text: "text-accent" },
} as const;

function StatusMark({
  card,
  muted = false,
}: {
  card: ModelCard;
  muted?: boolean;
}) {
  const status = STATUS_META[card.status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-micro font-medium",
        muted && card.status === "fetch" ? "text-muted" : status.text,
      )}
    >
      <span
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          muted && card.status === "fetch" ? "bg-muted/70" : status.dot,
        )}
        aria-hidden="true"
      />
      {card.statusText}
    </span>
  );
}

export function Models({ copy }: { copy: EditorialCopy }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const cards = copy.modelCards;
  const safeIndex = activeIndex < cards.length ? activeIndex : 0;
  const activeCard = cards[safeIndex];
  const specimen = MODEL_SPECIMENS[safeIndex] ?? MODEL_SPECIMENS[0];
  const isZh = /[\u4e00-\u9fff]/.test(copy.modelsTitle);
  const isInstalled = activeCard.status === "installed";

  const selectIndex = (next: number, moveFocus = false) => {
    const wrapped = (next + cards.length) % cards.length;
    setActiveIndex(wrapped);
    if (moveFocus) {
      tabRefs.current[wrapped]?.focus();
    }
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        selectIndex(idx + 1, true);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        selectIndex(idx - 1, true);
        break;
      case "Home":
        event.preventDefault();
        selectIndex(0, true);
        break;
      case "End":
        event.preventDefault();
        selectIndex(cards.length - 1, true);
        break;
      default:
        break;
    }
  };

  return (
    <section
      id="models"
      aria-labelledby="models-title"
      className="chamber-dark relative overflow-hidden bg-ground py-28 text-ink md:py-44"
    >
      {/* Subtle top winter-moonlight radial glow & horizon edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(60%_45%_at_50%_0%,rgb(138_180_248/0.09),transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Chamber Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            id="models-title"
            overline={copy.modelsOverline}
            title={copy.modelsTitle}
            lead={copy.modelsLead}
          />

          <div className="tnum flex items-center gap-4 font-mono text-micro uppercase tracking-[0.16em] text-muted lg:pb-1">
            <span>
              <span className="text-ink">{specimen.index}</span>
              {" / "}
              {String(cards.length).padStart(2, "0")}
            </span>
            <span className="h-3 w-px bg-hairline" aria-hidden="true" />
            <span>GGUF · LLAMA.CPP</span>
          </div>
        </div>

        {/* Monumental Active Specimen Stage */}
        <div
          role="tabpanel"
          id={`model-panel-${safeIndex}`}
          aria-labelledby={`model-tab-${safeIndex}`}
          className="mt-10 border-t border-hairline pt-8 md:mt-12 md:pt-10"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
            {/* Left 7 cols: Sculptural MoE Numerals + Hardware Compute & Memory Matrix */}
            <div className="flex flex-col justify-between lg:col-span-7 lg:border-r lg:border-hairline lg:pr-12 xl:pr-16">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="font-mono text-micro font-medium uppercase tracking-[0.16em] text-accent">
                    {isZh ? specimen.archZh : specimen.archEn}
                  </p>
                  <span className="tnum font-mono text-micro uppercase tracking-[0.14em] text-muted">
                    {isZh
                      ? `单步激活 ${specimen.activePercentText}`
                      : `${specimen.activePercentText} ACTIVE / TOKEN`}
                  </span>
                </div>

                {/* Monumental sparse MoE parameter numerals */}
                <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 md:mt-6">
                  <span className="tnum text-[clamp(54px,7.2vw,100px)] font-semibold leading-[0.94] tracking-[-0.045em] text-ink">
                    {specimen.activeParams}
                  </span>
                  <span
                    className="select-none text-[clamp(32px,4vw,54px)] font-light leading-none text-accent/65"
                    aria-hidden="true"
                  >
                    /
                  </span>
                  <span className="tnum text-[clamp(34px,4.5vw,64px)] font-normal leading-[0.98] tracking-[-0.035em] text-muted">
                    {specimen.totalParams}
                  </span>
                </div>
              </div>

              {/* Architectural Compute & Memory Allocation Matrix */}
              <div className="mt-8 space-y-6 border-t border-hairline pt-7 md:mt-10">
                {/* Primary Gauge: Memory Footprint against 64 GB reference */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <span className="font-mono text-micro uppercase tracking-[0.12em] text-muted">
                      {isZh
                        ? "显存 / 统一内存占用 · 64 GB 基准"
                        : "MEMORY FOOTPRINT · 64 GB REF"}
                    </span>
                    <div className="tnum flex items-baseline gap-3 font-mono">
                      <span className="whitespace-nowrap text-caption text-muted">
                        {isInstalled
                          ? copy.monitorValue
                          : activeCard.specs[2]?.value}
                      </span>
                      <span className="text-sm font-medium text-ink">
                        {specimen.memoryPercentText}
                      </span>
                    </div>
                  </div>

                  {/* Calibrated scaleX bar */}
                  <div
                    className="relative mt-2.5 h-2 overflow-hidden bg-ink/12"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full w-full origin-left bg-gradient-to-r from-accent to-accent-2 transition-transform duration-500 ease-out motion-reduce:transition-none"
                      style={{ transform: `scaleX(${specimen.memoryRatio})` }}
                    />
                  </div>

                  {/* Ruler ticks */}
                  <div
                    className="tnum mt-2 flex items-center justify-between font-mono text-micro text-muted/85"
                    aria-hidden="true"
                  >
                    {MEMORY_SCALE_TICKS.map((tick) => (
                      <span key={tick} className="flex flex-col items-center">
                        <span className="mb-1 h-1.5 w-px bg-hairline" />
                        {tick}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Secondary Instrumentation: Sparse Expert Routing Matrix + Context Window */}
                <div className="grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2 sm:gap-8">
                  {/* Sparse MoE Expert Matrix */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-mono text-micro uppercase tracking-[0.12em] text-muted">
                          {isZh ? "稀疏激活路由" : "SPARSE MOE ROUTING"}
                        </span>
                        <span className="tnum font-mono text-caption text-ink">
                          {specimen.activePercentText}
                        </span>
                      </div>
                      <div
                        className="mt-2.5 grid grid-cols-12 gap-1 sm:gap-[3px]"
                        aria-hidden="true"
                      >
                        {Array.from({ length: TOTAL_EXPERT_CELLS }, (_, idx) => {
                          const lit = idx < specimen.activeCells;
                          return (
                            <span
                              key={idx}
                              className={cn(
                                "h-2.5 transition-colors duration-300 motion-reduce:transition-none",
                                lit ? "bg-accent" : "bg-ink/12",
                              )}
                            />
                          );
                        })}
                      </div>
                    </div>
                    <p className="tnum mt-2 font-mono text-micro text-muted">
                      {isZh
                        ? `每次推理激活 ${specimen.activeParams} / ${specimen.totalParams}`
                        : `${specimen.activeParams} active of ${specimen.totalParams} params`}
                    </p>
                  </div>

                  {/* Context Window Allocation */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-mono text-micro uppercase tracking-[0.12em] text-muted">
                          {copy.benchTitle}
                        </span>
                        <span className="tnum font-mono text-caption text-ink">
                          {specimen.contextReadout}
                        </span>
                      </div>
                      <div
                        className="mt-2.5 h-2 overflow-hidden bg-ink/12"
                        aria-hidden="true"
                      >
                        <div
                          className="h-full w-full origin-left bg-ink/80 transition-transform duration-500 ease-out motion-reduce:transition-none"
                          style={{
                            transform: `scaleX(${specimen.contextRatio})`,
                          }}
                        />
                      </div>
                    </div>
                    <p className="tnum mt-2 font-mono text-micro text-muted">
                      {isInstalled ? copy.benchCurrent : activeCard.specs[1]?.value}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Active Specimen Dossier & Read-Only Telemetry */}
            <div className="flex flex-col justify-between lg:col-span-5 lg:pl-12 xl:pl-14">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="tnum font-mono text-caption font-medium tracking-[0.02em] text-ink">
                    {activeCard.chip}
                  </span>
                  <StatusMark card={activeCard} />
                </div>

                <h3 className="mt-4 text-2xl font-semibold leading-[1.22] tracking-[-0.025em] text-ink md:text-[28px]">
                  {activeCard.title}
                </h3>

                <p className="mt-3.5 max-w-[44ch] text-[15px] leading-[1.7] text-muted">
                  {activeCard.desc}
                </p>

                {/* Hairline-divided tabular specs */}
                <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
                  {activeCard.specs.map((spec) => (
                    <div
                      key={spec.key}
                      className="flex items-baseline justify-between gap-4 py-3"
                    >
                      <dt className="text-micro font-medium text-muted">
                        {spec.key}
                      </dt>
                      <dd className="tnum text-right font-mono text-caption text-ink">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Quiet read-only telemetry footer */}
              <div className="mt-6 pt-1">
                {isInstalled ? (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-micro">
                      <span className="inline-flex items-center gap-1.5 font-medium text-positive">
                        <span
                          className="size-1.5 rounded-full bg-positive"
                          aria-hidden="true"
                        />
                        {copy.monitorState}
                      </span>
                      <span className="text-muted/60" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-ink">{copy.benchFlag}</span>
                    </div>
                    <div className="tnum flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 font-mono text-micro text-muted">
                      <span className="whitespace-nowrap">
                        {copy.monitorLabel}
                        <span className="mx-1.5 text-muted/50">/</span>
                        <span className="text-ink">{copy.monitorValue}</span>
                      </span>
                      <span className="whitespace-nowrap">{copy.benchMax}</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <p className="font-mono text-micro text-ink/85">
                      {copy.benchFlag}
                    </p>
                    <p className="text-micro leading-relaxed text-muted">
                      {copy.benchNote}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Razor-Sharp 3-Column Architectural Index Bar */}
        <div
          role="tablist"
          aria-label={copy.modelsTitle}
          className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-3 md:gap-8"
        >
          {cards.map((card, index) => {
            const isActive = index === safeIndex;
            const meta = MODEL_SPECIMENS[index] ?? MODEL_SPECIMENS[0];
            return (
              <button
                key={card.chip}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`model-tab-${index}`}
                aria-selected={isActive}
                aria-controls={`model-panel-${index}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectIndex(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={cn(
                  "group relative cursor-pointer border-t border-hairline pt-4 pb-2 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none",
                  isActive ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {/* Crisp 2px frost-accent active bar */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 -top-px h-[2px] origin-left transition-transform duration-300 ease-out motion-reduce:transition-none",
                    isActive
                      ? "scale-x-100 bg-accent"
                      : "scale-x-0 bg-ink/35 group-hover:scale-x-100",
                  )}
                />

                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "tnum font-mono text-micro tracking-[0.14em]",
                      isActive ? "text-accent" : "text-muted",
                    )}
                  >
                    {meta.index}
                  </span>
                  <StatusMark card={card} muted={!isActive} />
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <span
                    className={cn(
                      "tnum font-mono text-sm font-medium tracking-[-0.01em] md:text-[15px]",
                      isActive
                        ? "text-ink"
                        : "text-ink/75 group-hover:text-ink",
                    )}
                  >
                    {card.chip}
                  </span>
                  <span className="tnum shrink-0 font-mono text-micro text-muted">
                    {meta.activeParams} / {meta.totalParams}
                  </span>
                </div>

                <p className="mt-1 text-caption leading-snug text-muted">
                  {card.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Quiet architectural footnote */}
        <p className="mt-10 max-w-3xl border-t border-hairline pt-5 text-micro leading-relaxed text-muted">
          {copy.modelsNote}
        </p>
      </div>
    </section>
  );
}

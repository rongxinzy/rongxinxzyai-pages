import type { EditorialCopy } from "./copy";
import { SectionHead } from "./SectionHead";

/* 原则区：左侧标题吸顶，右侧编号长列表。与模型区的卡片网格区分节奏。 */
export function Pillars({ copy }: { copy: EditorialCopy }) {
  return (
    <section
      className="mx-auto max-w-7xl px-6"
      id="local-models"
      aria-labelledby="pillars-title"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHead
            id="pillars-title"
            overline={copy.pillarsOverline}
            title={copy.pillarsTitle}
            lead={copy.pillarsLead}
            className="lg:sticky lg:top-28"
          />
        </div>
        <ol className="border-b border-hairline lg:col-span-7">
          {copy.principles.map((principle, index) => (
            <li
              key={principle.title}
              className="grid grid-cols-[3rem_1fr] gap-x-5 border-t border-hairline py-10 sm:grid-cols-[4.5rem_1fr] md:py-12"
            >
              <span
                className="tnum font-mono text-xl font-normal leading-tight tracking-tight text-accent sm:text-2xl"
                aria-hidden="true"
              >
                0{index + 1}
              </span>
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.015em] text-ink md:text-[22px]">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-[50ch] text-base leading-7 text-muted">
                  {principle.body}
                </p>
                <p className="mt-5 flex items-center gap-2.5 text-caption font-medium text-ink">
                  <span
                    className="h-px w-3 shrink-0 bg-accent/70"
                    aria-hidden="true"
                  />
                  {principle.foot}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

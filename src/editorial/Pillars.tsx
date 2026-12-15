import type { EditorialCopy } from "./copy";
import { SectionHead } from "./SectionHead";

/* 原则区：温暖羊皮纸底上的建筑章节，左侧标题吸顶，右侧大号衬线编号与发丝线分隔。 */
export function Pillars({ copy }: { copy: EditorialCopy }) {
  return (
    <section
      className="mx-auto max-w-7xl px-6"
      id="local-models"
      aria-labelledby="pillars-title"
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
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
              className="grid grid-cols-[4rem_1fr] items-start gap-x-6 border-t border-hairline py-12 sm:grid-cols-[5.5rem_1fr] sm:gap-x-8 md:py-16"
            >
              <span
                className="tnum select-none font-serif text-4xl font-normal leading-[0.95] tracking-[-0.03em] text-ink/20 md:text-5xl"
                aria-hidden="true"
              >
                0{index + 1}
              </span>
              <div>
                <h3 className="text-2xl font-semibold leading-[1.25] tracking-[-0.02em] text-ink">
                  {principle.title}
                </h3>
                <p className="mt-4 max-w-[48ch] text-base leading-[1.8] text-muted">
                  {principle.body}
                </p>
                <p className="mt-6 flex items-center gap-3 font-mono text-caption tracking-[0.01em] text-ink/85">
                  <span
                    className="h-px w-5 shrink-0 bg-accent"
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

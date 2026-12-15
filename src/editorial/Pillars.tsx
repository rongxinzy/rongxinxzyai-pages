import type { EditorialCopy } from "./copy";
import { Icon } from "./icons";
import { SectionHead } from "./SectionHead";

const PILLAR_FOOT_ICONS = ["shield-check", "key", "rule"] as const;

/* 原则区：左侧标题吸顶，右侧编号长列表。与模型区的卡片网格区分节奏。 */
export function Pillars({ copy }: { copy: EditorialCopy }) {
  return (
    <section
      className="mx-auto max-w-7xl px-6"
      id="local-models"
      aria-labelledby="pillars-title"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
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
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-hairline py-8 sm:grid-cols-[3.5rem_1fr] md:py-10"
            >
              <span
                className="tnum pt-1 font-mono text-sm font-medium text-accent"
                aria-hidden="true"
              >
                0{index + 1}
              </span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-base leading-7 text-muted">
                  {principle.body}
                </p>
                <p className="mt-5 inline-flex items-center gap-2 text-caption font-medium text-ink">
                  <Icon
                    name={PILLAR_FOOT_ICONS[index]}
                    size={16}
                    className="text-accent"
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

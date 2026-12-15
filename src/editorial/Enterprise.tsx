import { useEffect } from "react";
import { findFragmentTarget } from "../shared/site-navigation";
import type { SiteLocale } from "../shared/site-types";
import type { EditorialCopy } from "./copy";
import { Icon } from "./icons";
import { CloudShader } from "../effects/CloudShader";
import { TextGenerateEffect } from "../effects/TextGenerateEffect";
import { MovingBorderButton } from "../effects/MovingBorder";
import { TracingBeam } from "../effects/TracingBeam";
import { BackgroundBeams } from "../effects/BackgroundBeams";
import { SectionHead } from "./SectionHead";

const BOUNDARY_ICONS = ["dataset", "shield-check", "description"] as const;
const ARCH_ICONS = ["memory", "key", "terminal", "rule"] as const;

const sectionPad = "mx-auto max-w-7xl px-6 py-28 md:py-44";

export function Enterprise({
  copy,
  locale,
}: {
  copy: EditorialCopy;
  locale: SiteLocale;
}) {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      findFragmentTarget()?.scrollIntoView({
        behavior: "instant",
        block: "start",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [locale]);

  return (
    <main id="main" className="site-main" tabIndex={-1}>
      <section
        aria-labelledby="enterprise-title"
        className="relative flex min-h-[82vh] flex-col overflow-hidden bg-ground"
      >
        <div className="absolute inset-0" aria-hidden="true">
          <CloudShader
            speed={0.45}
            count={5}
            className="mask-fade-b h-full w-full"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[78%] bg-[radial-gradient(62%_56%_at_50%_38%,rgb(250_249_246/0.78),transparent_76%)]"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-36 pb-20 text-center md:pt-44 md:pb-24">
          <p className="inline-flex items-center gap-2.5 font-mono text-micro font-medium uppercase tracking-[0.2em] text-muted">
            <span
              className="size-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            {copy.enterpriseBadge}
          </p>
          <h1 id="enterprise-title" className="mt-8 text-ink md:mt-10">
            <TextGenerateEffect
              words={copy.enterpriseTitle[0]}
              staggerDelay={0.055}
              className="hero-editorial-lead block text-[clamp(26px,3.6vw,44px)] leading-[1.18] italic tracking-[0.02em]"
            />
            <TextGenerateEffect
              words={copy.enterpriseTitle[1]}
              staggerDelay={0.06}
              initialDelay={0.2}
              tokenClassName="hero-obsidian-glint"
              className="hero-accent-line mt-2.5 block text-balance text-[clamp(40px,6.8vw,84px)] leading-[1.06] md:mt-3"
            />
          </h1>
          <p className="mt-7 max-w-[50ch] text-balance text-base leading-[1.8] text-muted md:text-[18px] md:leading-[1.75]">
            {copy.enterpriseLead}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MovingBorderButton
              as="a"
              href="#contact"
              borderRadius="9999px"
              className="border-transparent bg-ink px-7 py-3 text-[15px] font-medium text-ground transition-colors hover:bg-ink/90"
            >
              <span className="inline-flex items-center gap-2">
                {copy.contactAction}
                <Icon name="arrow-forward" size={16} />
              </span>
            </MovingBorderButton>
            <a
              href={copy.enterpriseDocsHref}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-ground/85 px-6 py-3 text-[15px] font-medium text-ink transition-colors duration-200 hover:border-ink/30 hover:bg-[var(--color-surface,#ffffff)]"
            >
              {copy.enterpriseDocsAction}
              <Icon name="arrow-forward" size={16} />
            </a>
          </div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-8">
          <div className="border-t border-hairline pt-6 text-center">
            <p className="mx-auto max-w-2xl text-balance text-caption leading-6 text-muted">
              {copy.enterpriseStatus}
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="enterprise-vision-title"
        className="border-t border-hairline bg-mist"
      >
        <div className={sectionPad}>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            <SectionHead
              id="enterprise-vision-title"
              overline={copy.enterpriseVisionOverline}
              title={copy.enterpriseVisionTitle}
              lead={copy.enterpriseVisionBody}
              className="lg:col-span-7"
            />
            <div
              aria-labelledby="enterprise-audience-title"
              role="group"
              className="self-end border-t-2 border-ink pt-7 lg:col-span-4 lg:col-start-9"
            >
              <h2
                id="enterprise-audience-title"
                className="text-lg font-semibold tracking-[-0.015em] text-ink"
              >
                {copy.enterpriseAudienceTitle}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-muted">
                {copy.enterpriseAudienceBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="enterprise-capabilities-title"
        className="border-t border-hairline bg-ground"
      >
        <div className={sectionPad}>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionHead
                id="enterprise-capabilities-title"
                overline={copy.enterpriseCapabilitiesOverline}
                title={copy.enterpriseBenefitsTitle}
                lead={copy.enterpriseCapabilitiesLead}
                className="lg:sticky lg:top-32"
              />
            </div>
            <ol className="border-b border-hairline lg:col-span-7 lg:col-start-6">
              {copy.enterpriseBenefits.map((benefit, index) => (
                <li
                  key={benefit.title}
                  className="grid grid-cols-[3.5rem_1fr] items-start gap-x-6 border-t border-hairline py-12 sm:grid-cols-[4.75rem_1fr] md:py-14"
                >
                  <span
                    className="tnum select-none font-serif text-4xl font-normal leading-none tracking-tight text-ink/20 md:text-5xl"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink md:text-[22px]">
                      {benefit.title}
                    </h3>
                    <p className="mt-3.5 max-w-[54ch] text-[15px] leading-[1.8] text-muted">
                      {benefit.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="enterprise-scenarios-title"
        className="border-t border-hairline bg-mist"
      >
        <div className={sectionPad}>
          <SectionHead
            id="enterprise-scenarios-title"
            overline={copy.enterpriseScenariosOverline}
            title={copy.enterpriseScenariosTitle}
            lead={copy.enterpriseScenariosLead}
          />
          <div className="mt-16 grid gap-y-14 border-t border-hairline pt-12 md:mt-20 md:grid-cols-3 md:gap-y-0 md:divide-x md:divide-hairline">
            {copy.enterpriseScenarios.map((scenario, index) => (
              <article
                key={scenario.title}
                className="flex flex-col justify-between md:px-10 first:md:pl-0 last:md:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-micro font-medium tracking-[0.06em] text-accent">
                      {scenario.kicker}
                    </span>
                    <span
                      className="tnum shrink-0 select-none font-serif text-lg font-normal leading-none text-ink/25"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink md:text-[22px]">
                    {scenario.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.8] text-muted">
                    {scenario.body}
                  </p>
                </div>
                <p className="mt-10 flex items-start gap-2.5 border-t border-hairline pt-6 text-caption font-medium leading-6 text-ink">
                  <Icon
                    name="check-circle"
                    size={16}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  <span>{scenario.outcome}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="enterprise-arch-title"
        className="chamber-dark relative overflow-hidden border-t border-hairline bg-ground text-ink"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(64%_55%_at_50%_0%,rgb(138_180_248/0.11),transparent_72%)]"
        />
        <div className={`relative ${sectionPad}`}>
          <SectionHead
            id="enterprise-arch-title"
            overline={copy.enterpriseArchOverline}
            title={copy.enterpriseArchTitle}
            lead={copy.enterpriseArchLead}
          />
          <div className="mt-16 grid border-t border-b border-hairline md:mt-20 md:grid-cols-2">
            {copy.enterpriseArchSpecs.map((spec, index) => (
              <article
                key={spec.title}
                className={`p-8 transition-colors duration-300 hover:bg-mist/60 motion-reduce:transition-none md:p-12 ${
                  index > 0 ? "border-t border-hairline" : ""
                } ${index < 2 ? "md:border-t-0" : "md:border-t"} ${
                  index % 2 === 1 ? "md:border-l md:border-hairline" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-3">
                    <Icon
                      name={ARCH_ICONS[index]}
                      size={20}
                      className="text-accent"
                    />
                    <span
                      className="tnum font-mono text-micro text-muted"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                  </div>
                  <span className="border border-hairline bg-mist/70 px-2.5 py-1 font-mono text-micro font-medium uppercase tracking-[0.14em] text-accent">
                    {spec.badge}
                  </span>
                </div>
                <h3 className="mt-10 text-xl font-semibold tracking-[-0.02em] text-ink md:text-[23px]">
                  {spec.title}
                </h3>
                <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.8] text-muted">
                  {spec.body}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex items-start gap-3 text-caption leading-6 text-muted">
            <span
              className="mt-[0.75em] h-px w-5 shrink-0 bg-accent/60"
              aria-hidden="true"
            />
            <p className="max-w-2xl">{copy.enterpriseArchNote}</p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="enterprise-boundaries-title"
        className="bg-ground"
      >
        <div className={sectionPad}>
          <SectionHead
            id="enterprise-boundaries-title"
            title={copy.architectureTitle}
            lead={copy.architectureLead}
          />
          <div className="mt-16 grid gap-x-12 gap-y-14 md:mt-20 md:grid-cols-3">
            {copy.architecture.map((row, index) => {
              const clauses = row.items
                .split(/\s*[·/]\s*/)
                .map((s) => s.trim())
                .filter(Boolean);
              return (
                <div key={row.title} className="border-t-2 border-ink pt-8">
                  <div className="flex items-center justify-between gap-3">
                    <Icon
                      name={BOUNDARY_ICONS[index]}
                      size={20}
                      className="text-accent"
                    />
                    <span
                      className="tnum select-none font-serif text-2xl font-normal leading-none text-ink/20"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-ink">
                    {row.title}
                  </h3>
                  <ul className="mt-6 divide-y divide-hairline border-t border-hairline text-sm leading-6 text-muted">
                    {clauses.map((clause) => (
                      <li
                        key={clause}
                        className="flex items-start gap-2.5 py-3.5"
                      >
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{clause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="delivery-title"
        className="border-t border-hairline bg-mist"
      >
        <div className={sectionPad}>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionHead
                id="delivery-title"
                overline={copy.deliveryOverline}
                title={copy.deliveryTitle}
                className="lg:sticky lg:top-32"
              />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <TracingBeam>
                <ol className="space-y-16 pb-6 pl-8 md:pl-10">
                  {copy.delivery.map((step, index) => (
                    <li key={step.title}>
                      <span
                        className="tnum select-none font-serif text-3xl font-normal leading-none text-ink/25"
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </span>
                      <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ink md:text-[22px]">
                        {step.title}
                      </h3>
                      <p className="mt-3.5 max-w-[54ch] text-pretty text-[15px] leading-[1.8] text-muted">
                        {step.body}
                      </p>
                    </li>
                  ))}
                </ol>
              </TracingBeam>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="comparison-title"
        className="border-t border-hairline bg-ground"
      >
        <div className={sectionPad}>
          <SectionHead
            id="comparison-title"
            overline={copy.comparisonOverline}
            title={copy.comparisonTitle}
          />
          <p className="mt-4 text-caption text-muted md:hidden">
            {copy.comparisonHint}
          </p>
          <div
            className="mt-14 overflow-x-auto md:mt-16"
            tabIndex={0}
            role="region"
            aria-label={copy.comparisonTitle}
          >
            <table className="tnum w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink">
                  {copy.headers.map((label, index) => (
                    <th
                      key={label}
                      scope="col"
                      className={`py-4 font-mono text-micro font-medium uppercase tracking-[0.14em] ${
                        index === 0
                          ? "sticky left-0 bg-ground pr-6 pl-0 text-muted"
                          : index === 1
                            ? "px-6 text-muted"
                            : "pr-0 pl-6 text-ink"
                      }`}
                    >
                      {index === 2 ? (
                        <span className="inline-flex items-center gap-2">
                          <span
                            className="size-1.5 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          {label}
                        </span>
                      ) : (
                        label
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.comparison.map((row) => (
                  <tr key={row[0]} className="border-b border-hairline">
                    <th
                      scope="row"
                      className="sticky left-0 bg-ground py-6 pr-6 pl-0 align-top font-semibold text-ink"
                    >
                      {row[0]}
                    </th>
                    <td className="px-6 py-6 align-top leading-7 text-muted">
                      {row[1]}
                    </td>
                    <td className="py-6 pr-0 pl-6 align-top font-medium leading-7 text-ink">
                      {row[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="relative overflow-hidden border-t border-hairline bg-mist"
      >
        <BackgroundBeams className="opacity-70 [mask-image:linear-gradient(to_right,transparent_22%,black_85%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-40">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHead
                id="contact-title"
                overline={copy.contactOverline}
                title={copy.contactTitle}
                lead={copy.contactBody}
                className="max-w-lg"
              />
              <div className="mt-9">
                <a
                  href="mailto:likeran@rongxinzy.com"
                  className="group inline-flex max-w-full flex-wrap items-center gap-2.5 border-b border-ink pb-1.5 font-mono text-base font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent md:text-lg"
                >
                  <span>likeran@rongxinzy.com</span>
                  <Icon
                    name="arrow-forward"
                    size={16}
                    className="text-accent transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </a>
              </div>
              <p className="mt-10 max-w-md border-t border-hairline pt-6 text-caption leading-6 text-muted">
                {copy.scope}
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="grid grid-cols-1 items-start gap-8 min-[420px]:grid-cols-2">
                {["/zhiyuan-community-qr.png", "/zhiyuan-official-qr.png"].map(
                  (src, index) => (
                    <figure
                      key={src}
                      className="flex flex-col items-center text-center"
                    >
                      <div className="w-full max-w-[184px] rounded-md bg-[var(--color-surface,#ffffff)] p-3.5 shadow-[0_12px_36px_rgb(11_13_18/0.06)]">
                        <img
                          src={src}
                          width="156"
                          height="156"
                          alt={copy.qr[index]}
                          loading="lazy"
                          className="block h-auto w-full"
                        />
                      </div>
                      <figcaption className="mt-4 font-mono text-micro font-medium uppercase tracking-[0.14em] text-muted">
                        {copy.qr[index]}
                      </figcaption>
                    </figure>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

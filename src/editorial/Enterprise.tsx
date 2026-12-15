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

const sectionPad = "mx-auto max-w-7xl px-6 py-28 md:py-40";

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
        className="relative flex min-h-[78vh] flex-col overflow-hidden bg-ground"
      >
        <div className="absolute inset-0" aria-hidden="true">
          <CloudShader
            speed={0.5}
            count={5}
            className="mask-fade-b h-full w-full"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[76%] bg-[radial-gradient(58%_58%_at_50%_40%,rgb(255_255_255/0.72),transparent_76%)]"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-36 pb-24 text-center md:pt-44 md:pb-28">
          <span className="glass-chip rounded-full border border-hairline px-4 py-1.5 font-mono text-micro font-medium uppercase tracking-[0.18em] text-muted">
            {copy.enterpriseBadge}
          </span>
          <h1 id="enterprise-title" className="mt-9 text-ink">
            <TextGenerateEffect
              words={copy.enterpriseTitle[0]}
              staggerDelay={0.055}
              className={`hero-editorial-lead block ${
                locale === "en"
                  ? "text-[clamp(26px,3.8vw,44px)] leading-[1.16] italic tracking-[0.01em]"
                  : "text-[clamp(26px,3.8vw,42px)] leading-[1.22]"
              }`}
            />
            <TextGenerateEffect
              words={copy.enterpriseTitle[1]}
              staggerDelay={0.06}
              initialDelay={0.2}
              tokenClassName="hero-obsidian-glint"
              className="hero-accent-line mt-2.5 block text-[clamp(38px,6vw,70px)] leading-[1.06] md:mt-3"
            />
          </h1>
          <p className="mt-7 max-w-[52ch] text-balance text-base leading-8 text-muted md:text-lg md:leading-8">
            {copy.enterpriseLead}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MovingBorderButton
              as="a"
              href="#contact"
              borderRadius="9999px"
              className="border-transparent bg-ink px-7 py-3 text-[15px] font-semibold text-white shadow-[0_1px_3px_rgb(9_13_22/0.25),0_10px_24px_rgb(9_13_22/0.14)] transition-colors hover:bg-black"
            >
              <span className="inline-flex items-center gap-2">
                {copy.contactAction}
                <Icon name="arrow-forward" size={16} />
              </span>
            </MovingBorderButton>
            <a
              href={copy.enterpriseDocsHref}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-mist"
            >
              {copy.enterpriseDocsAction}
              <Icon name="arrow-forward" size={16} />
            </a>
          </div>
          <p className="mt-10 max-w-xl text-caption leading-6 text-muted">
            {copy.enterpriseStatus}
          </p>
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
              className="self-end border-t border-ink pt-7 lg:col-span-4 lg:col-start-9"
            >
              <h2
                id="enterprise-audience-title"
                className="text-base font-semibold tracking-tight text-ink"
              >
                {copy.enterpriseAudienceTitle}
              </h2>
              <p className="mt-3.5 text-[15px] leading-7 text-muted">
                {copy.enterpriseAudienceBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="enterprise-capabilities-title"
        className="bg-ground"
      >
        <div className={sectionPad}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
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
                  className="grid grid-cols-[2.5rem_1fr] gap-x-5 border-t border-hairline py-10 sm:grid-cols-[3.5rem_1fr] md:py-12"
                >
                  <span
                    className="tnum pt-1 font-mono text-sm font-medium text-accent"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-3.5 max-w-[54ch] text-[15px] leading-7 text-muted">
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
          <div className="mt-16 grid gap-y-12 border-t border-hairline pt-10 md:grid-cols-3 md:gap-y-0 md:divide-x md:divide-hairline">
            {copy.enterpriseScenarios.map((scenario) => (
              <article
                key={scenario.title}
                className="flex flex-col justify-between md:px-9 first:md:pl-0 last:md:pr-0"
              >
                <div>
                  <span className="font-mono text-micro font-medium text-accent">
                    {scenario.kicker}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                    {scenario.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-7 text-muted">
                    {scenario.body}
                  </p>
                </div>
                <p className="mt-8 flex items-start gap-2.5 border-t border-hairline pt-5 text-caption font-medium leading-6 text-ink">
                  <Icon
                    name="check-circle"
                    size={16}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  {scenario.outcome}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="enterprise-arch-title" className="bg-ground">
        <div className={sectionPad}>
          <SectionHead
            id="enterprise-arch-title"
            overline={copy.enterpriseArchOverline}
            title={copy.enterpriseArchTitle}
            lead={copy.enterpriseArchLead}
          />
          <div
            className="mt-16 grid overflow-hidden rounded-2xl border border-hairline bg-hairline md:grid-cols-2"
            style={{ gap: "1px" }}
          >
            {copy.enterpriseArchSpecs.map((spec, index) => (
              <article key={spec.title} className="bg-white p-8 md:p-11">
                <div className="flex items-center justify-between gap-3">
                  <Icon
                    name={ARCH_ICONS[index]}
                    size={20}
                    className="text-accent"
                  />
                  <span className="font-mono text-micro font-medium uppercase tracking-[0.12em] text-muted">
                    {spec.badge}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold tracking-tight text-ink">
                  {spec.title}
                </h3>
                <p className="mt-3.5 text-[15px] leading-7 text-muted">
                  {spec.body}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-caption leading-6 text-muted">
            {copy.enterpriseArchNote}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="enterprise-boundaries-title"
        className="border-t border-hairline bg-mist"
      >
        <div className={sectionPad}>
          <SectionHead
            id="enterprise-boundaries-title"
            title={copy.architectureTitle}
            lead={copy.architectureLead}
          />
          <div className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-3">
            {copy.architecture.map((row, index) => {
              const clauses = row.items
                .split(/\s*[·/]\s*/)
                .map((s) => s.trim())
                .filter(Boolean);
              return (
                <div key={row.title} className="border-t border-ink pt-7">
                  <Icon
                    name={BOUNDARY_ICONS[index]}
                    size={20}
                    className="text-accent"
                  />
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">
                    {row.title}
                  </h3>
                  <ul className="mt-5 space-y-2.5 text-sm leading-6 text-muted">
                    {clauses.map((clause) => (
                      <li key={clause} className="flex items-start gap-2.5">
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

      <section aria-labelledby="delivery-title" className="bg-ground">
        <div className={sectionPad}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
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
                <ol className="space-y-14 pb-4 pl-8">
                  {copy.delivery.map((step, index) => (
                    <li key={step.title}>
                      <span
                        className="tnum font-mono text-sm font-medium text-accent"
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </span>
                      <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-[56ch] text-pretty text-[15px] leading-7 text-muted">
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
        className="border-t border-hairline bg-mist"
      >
        <div className={sectionPad}>
          <SectionHead
            id="comparison-title"
            overline={copy.comparisonOverline}
            title={copy.comparisonTitle}
          />
          <p className="mt-3 text-caption text-muted md:hidden">
            {copy.comparisonHint}
          </p>
          <div
            className="mt-14 overflow-x-auto rounded-2xl border border-hairline bg-white"
            tabIndex={0}
            role="region"
            aria-label={copy.comparisonTitle}
          >
            <table className="tnum w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-mist">
                  {copy.headers.map((label, index) => (
                    <th
                      key={label}
                      scope="col"
                      className={`px-6 py-4 font-mono text-micro font-medium uppercase tracking-[0.12em] ${
                        index === 2 ? "text-ink" : "text-muted"
                      }`}
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.comparison.map((row) => (
                  <tr key={row[0]} className="border-t border-hairline">
                    <th
                      scope="row"
                      className="sticky left-0 bg-white px-6 py-5 font-medium text-ink"
                    >
                      {row[0]}
                    </th>
                    <td className="px-6 py-5 leading-6 text-muted">{row[1]}</td>
                    <td className="px-6 py-5 leading-6 text-ink">{row[2]}</td>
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
        className="bg-ground"
      >
        <div className={sectionPad}>
          <div className="relative overflow-hidden rounded-2xl border border-hairline bg-white">
            <BackgroundBeams className="[mask-image:linear-gradient(to_right,transparent_25%,black_80%)]" />
            <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:p-16">
              <div>
                <SectionHead
                  id="contact-title"
                  overline={copy.contactOverline}
                  title={copy.contactTitle}
                  lead={copy.contactBody}
                  className="max-w-md"
                />
                <a
                  href="mailto:likeran@rongxinzy.com"
                  className="mt-7 inline-flex max-w-full flex-wrap items-center gap-2 font-mono text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  likeran@rongxinzy.com
                  <Icon name="arrow-forward" size={14} />
                </a>
                <p className="mt-8 max-w-md text-caption leading-6 text-muted">
                  {copy.scope}
                </p>
              </div>
              <div className="grid grid-cols-1 items-start gap-5 min-[420px]:grid-cols-2">
                {["/zhiyuan-community-qr.png", "/zhiyuan-official-qr.png"].map(
                  (src, index) => (
                    <figure
                      key={src}
                      className="flex w-full max-w-56 flex-col items-center justify-center justify-self-center rounded-xl bg-mist p-6"
                    >
                      <img
                        src={src}
                        width="136"
                        height="136"
                        alt={copy.qr[index]}
                        loading="lazy"
                        className="h-auto w-full max-w-36 rounded-lg bg-white p-1.5"
                      />
                      <figcaption className="mt-3.5 text-caption font-medium text-muted">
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

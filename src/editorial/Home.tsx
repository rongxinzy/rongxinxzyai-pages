import { useEffect, useRef, useState } from "react";
import type { SiteSiteProps } from "../shared/site-types";
import type { EditorialCopy } from "./copy";
import { GITHUB } from "./copy";
import { Icon } from "./icons";
import { Showcase } from "./Showcase";
import { DesktopPetGallery } from "./DesktopPetGallery";
import { Models } from "./Models";
import { Pillars } from "./Pillars";
import { Downloads } from "./Downloads";
import { CloudShader } from "../effects/CloudShader";
import { TextGenerateEffect } from "../effects/TextGenerateEffect";
import { MovingBorderButton } from "../effects/MovingBorder";
import { BackgroundBeams } from "../effects/BackgroundBeams";
import { SmoothScroll } from "../effects/SmoothScroll";
import { SectionHead } from "./SectionHead";
import { GitHubStarButton } from "../shared/GitHubStarButton";
import { trackOutboundCta } from "../shared/analytics";

const PLATFORM_ICONS = ["laptop", "monitor"] as const;

const sectionPad = "py-28 md:py-40";

export function Home({
  copy,
  locale,
  release,
  releaseStatus,
  preferredPlatform,
}: SiteSiteProps & { copy: EditorialCopy }) {
  const en = locale === "en";

  return (
    <main id="main" className="site-main" tabIndex={-1}>
      <SmoothScroll />

      {/* Act I — Monumental Winter Gallery Hero (#FAF9F6) */}
      <section
        aria-labelledby="hero-title"
        className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-ground"
      >
        <div className="absolute inset-0" aria-hidden="true">
          <CloudShader
            speed={0.45}
            count={5}
            skyTopColor="#dce8f5"
            skyBottomColor="#faf9f6"
            cloudColor="#ffffff"
            className="mask-fade-b h-full w-full"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[72%] bg-[radial-gradient(62%_56%_at_50%_40%,rgb(250_249_246/0.54),transparent_78%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 pt-28 pb-14 text-center md:pt-32 md:pb-20">
          {/* Whisper-quiet typographic edition mark */}
          <div className="inline-flex items-center gap-2.5 font-mono text-micro font-medium tracking-[0.14em] text-muted">
            <span
              className="size-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span className="tnum">
              {releaseStatus === "ready" && release
                ? `v${release.version} ${copy.releaseStable}`
                : copy.releaseFallback}
            </span>
          </div>

          <h1 id="hero-title" className="mt-8 text-ink md:mt-10">
            <TextGenerateEffect
              words={copy.headlineTop}
              staggerDelay={0.055}
              className={`hero-editorial-lead block ${
                en
                  ? "text-[clamp(28px,4vw,52px)] leading-[1.15] italic tracking-[0.005em]"
                  : "pl-[0.42em] text-[clamp(28px,4.2vw,52px)] leading-[1.24]"
              }`}
            />
            <TextGenerateEffect
              words={copy.headlineAccent}
              staggerDelay={0.06}
              initialDelay={0.22}
              tokenClassName="hero-obsidian-glint"
              className={`hero-accent-line mt-3 block leading-[1.03] md:mt-4 ${
                en
                  ? "text-[clamp(40px,6.4vw,86px)]"
                  : "pl-[0.34em] text-[clamp(44px,7.8vw,98px)]"
              }`}
            />
          </h1>

          <p className="mt-7 max-w-[46ch] text-pretty text-base leading-[1.8] text-muted md:mt-9 md:text-[18px] md:leading-[1.75]">
            {copy.heroLead}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 md:mt-11">
            <MovingBorderButton
              as="a"
              href="#download"
              borderRadius="9999px"
              borderClassName="h-24 w-24 bg-[radial-gradient(rgb(138_180_248/0.75)_28%,rgb(250_249_246/0.55)_56%,transparent_76%)] opacity-85"
              className="border-transparent bg-ink px-8 py-3.5 text-[15px] font-medium text-ground shadow-[0_1px_2px_rgb(11_13_18/0.24),0_14px_32px_rgb(11_13_18/0.14)] transition-opacity duration-200 hover:opacity-92"
            >
              <span className="inline-flex items-center gap-2">
                <Icon name="download" size={16} />
                {copy.heroCtaPrimary}
              </span>
            </MovingBorderButton>
            <a
              href="#workbench"
              onClick={() => trackOutboundCta("live_demo", locale)}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-ground/75 px-7 py-3.5 text-[15px] font-medium text-ink transition-colors duration-200 hover:border-ink/30 hover:bg-surface"
            >
              <Icon name="play" size={15} />
              {copy.heroCtaSecondary}
            </a>
            <GitHubStarButton locale={locale} copy={copy} variant="hero" />
          </div>
        </div>

        {/* Architectural full-width bottom rule */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-8">
          <div className="flex flex-col items-center justify-between gap-3 border-t border-hairline pt-5 sm:flex-row">
            <div className="tnum flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-micro text-muted sm:justify-start">
              <span className="font-mono font-medium uppercase tracking-[0.14em] text-ink/80">
                {copy.agplChip}
              </span>
              {copy.platforms.map((platform, index) => (
                <span
                  key={platform}
                  className="inline-flex items-center gap-x-3.5"
                >
                  <span
                    aria-hidden="true"
                    className="hidden select-none text-ink/25 sm:inline"
                  >
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Icon name={PLATFORM_ICONS[index]} size={13} />
                    {platform}
                  </span>
                </span>
              ))}
            </div>
            <a
              href="#workbench"
              onClick={() => trackOutboundCta("live_demo", locale)}
              className="group inline-flex items-center gap-2 font-mono text-micro uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-ink"
            >
              <span>{copy.showcaseOverline}</span>
              <Icon
                name="arrow-upward"
                size={13}
                className="rotate-180 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Act II — Cinema Perspective Showcase (#FAF9F6) */}
      <Showcase copy={copy} locale={locale} />

      {/* Act III — Obsidian Compute Chamber (.chamber-dark #08090C owned by Models.tsx) */}
      <Models copy={copy} />

      {/* Act IV — Warm Paper Gallery Return (#FAF9F6 owned by DesktopPetGallery.tsx) */}
      <DesktopPetGallery copy={copy} locale={locale} />

      {/* Act V — Warm Vellum Principles (#F2F0EB) */}
      <div className="bg-mist">
        <div className={sectionPad}>
          <Pillars copy={copy} />
        </div>
      </div>

      {/* Act VI — Paper Daylight Downloads (#FAF9F6) */}
      <div className="bg-ground">
        <div className={sectionPad}>
          <Downloads
            locale={locale}
            copy={copy}
            release={release}
            status={releaseStatus}
            preferredPlatform={preferredPlatform}
          />
        </div>
      </div>

      {/* Act VII — Obsidian Finale (.chamber-dark #08090C) */}
      <OssSection copy={copy} locale={locale} />
    </main>
  );
}

function OssSection({
  copy,
  locale,
}: {
  copy: EditorialCopy;
  locale: SiteSiteProps["locale"];
}) {
  const [copyStatus, setCopyStatus] = useState<
    "idle" | "copying" | "copied" | "error"
  >("idle");
  const command = useRef<HTMLElement>(null);
  const copied = copyStatus === "copied";

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopyStatus("idle"), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const onCopy = async () => {
    setCopyStatus("copying");
    try {
      await navigator.clipboard.writeText(copy.cloneCommand);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
      // Keep the full command available when clipboard access is unavailable.
      if (command.current) {
        command.current.focus();
        const range = document.createRange();
        range.selectNodeContents(command.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    }
  };

  return (
    <section
      aria-labelledby="oss-title"
      className="chamber-dark relative overflow-hidden bg-ground text-ink"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[55%] bg-[radial-gradient(60%_52%_at_50%_0%,rgb(138_180_248/0.11),transparent_72%)]"
      />
      <BackgroundBeams className="opacity-75 [mask-image:radial-gradient(60%_62%_at_50%_46%,transparent_36%,black_100%)]" />
      <div className="relative mx-auto max-w-4xl px-6 py-32 text-center md:py-48">
        <SectionHead
          id="oss-title"
          align="center"
          serif
          overline={copy.ossOverline}
          title={copy.ossTitle}
          lead={copy.ossBody}
        />

        {/* Luminous terminal command bar */}
        <div className="mx-auto mt-12 flex max-w-3xl items-center gap-3 rounded-2xl border border-hairline bg-mist/90 p-2 pl-5 shadow-[0_24px_70px_rgb(0_0_0/0.45)]">
          <span
            aria-hidden="true"
            className="select-none font-mono text-sm text-accent/80"
          >
            $
          </span>
          <code
            ref={command}
            tabIndex={-1}
            className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-2 text-left font-mono text-sm text-ink/95 selection:bg-accent/30 selection:text-ink focus-visible:outline-accent"
          >
            {copy.cloneCommand}
          </code>
          <button
            type="button"
            onClick={onCopy}
            disabled={copyStatus === "copying"}
            aria-busy={copyStatus === "copying"}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-hairline bg-surface px-4 py-2 text-caption font-medium text-ink transition-colors duration-200 hover:border-accent/45 hover:bg-ink/10"
          >
            <Icon name={copied ? "check" : "copy"} size={14} />
            {copied ? copy.copiedCommand : copy.copyCommand}
          </button>
        </div>

        <p
          role="status"
          className="mx-auto mt-3 min-h-5 max-w-lg text-caption text-muted"
        >
          {copyStatus === "error"
            ? copy.copyFailedCommand
            : copied
              ? copy.copiedCommand
              : ""}
        </p>

        <div className="mt-5 flex justify-center">
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackOutboundCta("github_star", locale)}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-medium text-ground transition-opacity duration-200 hover:opacity-90"
          >
            <Icon name="star" size={15} />
            {copy.ossStar}
          </a>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type {
  SiteLocale,
  SitePlatform,
  SiteRelease,
  SiteReleaseStatus,
} from "../shared/site-types";
import { GITHUB, type EditorialCopy } from "./copy";
import { Icon } from "./icons";
import { cn } from "../lib/utils";
import { SectionHead } from "./SectionHead";
import { GitHubStarButton } from "../shared/GitHubStarButton";
import { trackOutboundCta } from "../shared/analytics";

type DownloadPlatform = Exclude<SitePlatform, "macosIntel">;

const PLATFORM_ICONS: Record<DownloadPlatform, "apple" | "windows"> = {
  macos: "apple",
  windows: "windows",
};

type WindowsEdition = "lite" | "cuda";

const WINDOWS_EDITIONS: WindowsEdition[] = ["lite", "cuda"];

const WINDOWS_EDITION_LABELS: Record<
  SiteLocale,
  Record<WindowsEdition, { name: string; note: string }>
> = {
  "zh-CN": {
    lite: { name: "轻量版", note: "不含本地推理" },
    cuda: {
      name: "CUDA 版",
      note: "内置 NVIDIA CUDA 本地推理，需兼容显卡与驱动",
    },
  },
  en: {
    lite: { name: "Lite", note: "No local inference" },
    cuda: {
      name: "CUDA",
      note: "Built-in NVIDIA CUDA local inference; compatible GPU and driver required",
    },
  },
};

function detectMacArch(): "arm64" | "x64" {
  if (typeof window === "undefined") return "arm64";
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    const debugInfo = gl?.getExtension("WEBGL_debug_renderer_info");
    const renderer =
      debugInfo && gl
        ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL))
        : "";
    if (/intel|amd/i.test(renderer) && !/apple/i.test(renderer)) {
      return "x64";
    }
  } catch {
    // fallback
  }
  return "arm64";
}

type DownloadedInstaller = {
  label: string;
  url: string;
  version?: string;
};

function DownloadThankYouModal({
  installer,
  locale,
  copy,
  onClose,
}: {
  installer: DownloadedInstaller;
  locale: SiteLocale;
  copy: EditorialCopy;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const container = dialogRef.current;
      if (!container) return;
      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.getClientRects().length > 0);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          !container.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          !container.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocused?.isConnected) {
        previousFocused.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  const modal = (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      data-lenis-prevent
    >
      <div
        className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="download-thanks-title"
        aria-describedby="download-thanks-desc"
        className="relative z-10 w-full max-w-lg rounded-2xl border border-hairline bg-ground p-6 text-ink shadow-[0_24px_70px_rgb(11_13_18/0.22)] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="inline-flex items-center gap-2 font-mono text-micro font-medium uppercase tracking-[0.14em] text-accent">
            <span
              className="size-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            {copy.downloadModalOverline}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={copy.downloadModalClose}
            className="-mr-2 -mt-2 inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-mist hover:text-ink"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <h3
          id="download-thanks-title"
          className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink"
        >
          {copy.downloadModalTitle}
        </h3>

        <p className="tnum mt-2 font-mono text-caption text-muted">
          {installer.version
            ? `${installer.label} · v${installer.version}`
            : installer.label}
        </p>

        <p
          id="download-thanks-desc"
          className="mt-4 text-sm leading-6 text-muted"
        >
          {copy.downloadModalLead}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <GitHubStarButton locale={locale} copy={copy} variant="solid" />
          <a
            href={`${GITHUB}/releases`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutboundCta("github_repo", locale)}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-ground px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/30 hover:bg-mist"
          >
            <span>{copy.downloadModalReleases}</span>
            <Icon name="arrow-forward" size={14} />
          </a>
        </div>

        <p className="mt-6 border-t border-hairline pt-4 text-caption text-muted">
          {copy.downloadModalDirectPrefix}
          <a
            href={installer.url}
            onClick={() => trackOutboundCta("installer_download", locale)}
            className="font-medium text-accent underline underline-offset-4 hover:text-ink"
          >
            {copy.downloadModalDirectLink}
          </a>
        </p>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modal, document.body);
}

export function Downloads({
  locale,
  copy,
  release,
  status,
  preferredPlatform,
}: {
  locale: SiteLocale;
  copy: EditorialCopy;
  release: SiteRelease | null;
  status: SiteReleaseStatus;
  preferredPlatform?: Exclude<SitePlatform, "macosIntel">;
}) {
  const [macArch, setMacArch] = useState<"arm64" | "x64">(detectMacArch);
  const [windowsEdition, setWindowsEdition] = useState<WindowsEdition>("lite");
  const [downloaded, setDownloaded] = useState<DownloadedInstaller | null>(null);
  const editionLabels = WINDOWS_EDITION_LABELS[locale];

  function handleInstallerClick(label: string, url: string) {
    trackOutboundCta("installer_download", locale);
    setDownloaded({ label, url, version: release?.version });
  }

  function windowsArtifactOf(edition: WindowsEdition) {
    if (!release) return undefined;
    if (edition === "cuda") return release.artifacts.windowsCuda;
    return release.artifacts.windows;
  }

  const windowsEditions = WINDOWS_EDITIONS.filter(
    (edition) => edition === "lite" || windowsArtifactOf(edition) !== undefined,
  );
  const activeWindowsEdition = windowsEditions.includes(windowsEdition)
    ? windowsEdition
    : "lite";

  const platforms: Array<{
    id: DownloadPlatform;
    title: string;
    detail: string;
    ext: string;
    capability: string;
    isCaution?: boolean;
  }> = [
    {
      id: "macos",
      title: "macOS",
      detail:
        macArch === "arm64"
          ? locale === "en"
            ? "Apple silicon"
            : "Apple Silicon"
          : "Intel",
      ext: ".pkg",
      capability:
        locale === "en"
          ? "Standard installer, no local inference"
          : "标准安装包，不含本地推理",
    },
    {
      id: "windows",
      title: "Windows",
      detail: "x64",
      ext: ".exe",
      capability: editionLabels[activeWindowsEdition].note,
      isCaution: activeWindowsEdition === "lite",
    },
  ];

  function artifactOf(id: DownloadPlatform) {
    if (!release) return undefined;
    if (id === "windows") return windowsArtifactOf(activeWindowsEdition);
    if (id === "macos") {
      return macArch === "x64"
        ? (release.artifacts.macosIntel ?? release.artifacts.macos)
        : release.artifacts.macos;
    }
    return release.artifacts[id];
  }

  function sizeOf(id: DownloadPlatform) {
    const artifact = artifactOf(id);
    return artifact ? `${(artifact.size / 1_000_000).toFixed(0)} MB` : null;
  }

  const altMacArtifact =
    release &&
    (macArch === "arm64"
      ? release.artifacts.macosIntel
      : release.artifacts.macos);
  const altMacSize = altMacArtifact
    ? `${(altMacArtifact.size / 1_000_000).toFixed(0)} MB`
    : null;

  return (
    <section
      className="mx-auto max-w-7xl px-6"
      id="download"
      aria-labelledby="download-title"
    >
      <SectionHead
        id="download-title"
        overline={copy.downloadOverline}
        title={copy.downloadTitle}
        lead={copy.downloadLead}
      />

      {/* Crisp hairline architectural ledger bar */}
      <div
        className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-hairline py-4"
        role="status"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span
            className={cn(
              "tnum font-mono text-caption",
              release ? "text-ink" : "text-muted",
              status === "loading" && "motion-safe:animate-pulse",
            )}
          >
            {release
              ? `${copy.version} v${release.version}`
              : status === "loading"
                ? copy.loading
                : copy.unavailable}
          </span>
          <span className="hidden text-ink/25 sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="text-caption text-muted">
            {copy.downloadAssurance}
          </span>
        </div>

        <a
          className="group inline-flex items-center gap-1.5 text-caption font-medium text-accent transition-colors hover:text-ink"
          href={`${GITHUB}/releases`}
          onClick={() => trackOutboundCta("github_repo", locale)}
        >
          {copy.releases}
          <Icon
            name="arrow-forward"
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
          />
        </a>
      </div>

      {/* Sculptural dual-monolith download columns separated by a delicate vertical hairline */}
      <div
        className="grid border-b border-hairline md:grid-cols-2 md:divide-x md:divide-hairline"
        aria-busy={status === "loading"}
      >
        {platforms.map((platform, index) => {
          const artifact = artifactOf(platform.id);
          const size = sizeOf(platform.id);
          const isPreferred =
            preferredPlatform !== undefined &&
            platform.id === preferredPlatform;
          return (
            <article
              key={platform.id}
              className={cn(
                "relative flex flex-col justify-between py-10 md:py-14",
                index === 0
                  ? "md:pr-12 lg:pr-16"
                  : "border-t border-hairline md:border-t-0 md:pl-12 lg:pl-16",
              )}
            >
              {isPreferred ? (
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] -translate-y-px bg-ink"
                  aria-hidden="true"
                />
              ) : null}

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <Icon
                      name={PLATFORM_ICONS[platform.id]}
                      size={26}
                      className={isPreferred ? "text-ink" : "text-ink/80"}
                    />
                    <h3 className="text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
                      {platform.title}
                    </h3>
                  </div>

                  {isPreferred ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-micro font-medium uppercase tracking-[0.14em] text-accent">
                      <span
                        className="size-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      {locale === "en" ? "Recommended" : "推荐"}
                    </span>
                  ) : null}
                </div>

                {/* Tactile segmented arch / edition selector */}
                {platform.id === "macos" ? (
                  <div className="mt-7">
                    <div
                      role="group"
                      aria-label={
                        locale === "en"
                          ? "macOS architecture"
                          : "macOS 芯片架构"
                      }
                      className="inline-flex rounded-full bg-mist p-1"
                    >
                      <button
                        type="button"
                        aria-pressed={macArch === "arm64"}
                        onClick={() => setMacArch("arm64")}
                        className={cn(
                          "rounded-full border px-3.5 py-1.5 text-micro transition-colors",
                          macArch === "arm64"
                            ? "border-hairline bg-ground font-medium text-ink"
                            : "border-transparent text-muted hover:text-ink",
                        )}
                      >
                        Apple Silicon
                      </button>
                      <button
                        type="button"
                        aria-pressed={macArch === "x64"}
                        onClick={() => setMacArch("x64")}
                        className={cn(
                          "rounded-full border px-3.5 py-1.5 text-micro transition-colors",
                          macArch === "x64"
                            ? "border-hairline bg-ground font-medium text-ink"
                            : "border-transparent text-muted hover:text-ink",
                        )}
                      >
                        Intel
                      </button>
                    </div>
                  </div>
                ) : platform.id === "windows" && windowsEditions.length > 1 ? (
                  <div className="mt-7">
                    <div
                      role="group"
                      aria-label={
                        locale === "en" ? "Windows edition" : "Windows 版本"
                      }
                      className="inline-flex rounded-full bg-mist p-1"
                    >
                      {windowsEditions.map((edition) => (
                        <button
                          key={edition}
                          type="button"
                          aria-pressed={activeWindowsEdition === edition}
                          onClick={() => setWindowsEdition(edition)}
                          className={cn(
                            "rounded-full border px-3.5 py-1.5 text-micro transition-colors",
                            activeWindowsEdition === edition
                              ? "border-hairline bg-ground font-medium text-ink"
                              : "border-transparent text-muted hover:text-ink",
                          )}
                        >
                          {editionLabels[edition].name}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="mt-7 font-mono text-micro uppercase tracking-[0.1em] text-muted">
                    {platform.detail}
                  </p>
                )}

                {/* Quiet capability & artifact metadata */}
                <div className="mt-7 space-y-1.5">
                  <p
                    className={cn(
                      "text-sm leading-6",
                      platform.isCaution ? "text-caution" : "text-muted",
                    )}
                  >
                    {platform.capability}
                  </p>
                  <p className="tnum font-mono text-micro tracking-[0.04em] text-muted">
                    {platform.ext}
                    {size ? ` · ${copy.sizeLabel} ${size}` : ""}
                  </p>
                </div>
              </div>

              {/* Commanding obsidian pill for primary / crisp hairline pill for secondary */}
              <div className="mt-10">
                {artifact ? (
                  <>
                    <a
                      className={cn(
                        "inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[15px] font-medium transition-colors sm:w-auto sm:min-w-[260px]",
                        isPreferred
                          ? "bg-ink text-ground hover:bg-ink/90"
                          : "border border-ink/20 bg-transparent text-ink hover:border-ink/45 hover:bg-mist/70",
                      )}
                      href={artifact.url}
                      aria-label={`${copy.headerDownload} ${platform.title} ${platform.detail}`}
                      onClick={() =>
                        handleInstallerClick(
                          platform.id === "macos"
                            ? `macOS · ${macArch === "arm64" ? "Apple Silicon" : "Intel"} (.pkg)`
                            : `Windows · ${editionLabels[activeWindowsEdition].name} (.exe)`,
                          artifact.url,
                        )
                      }
                    >
                      <Icon name="download" size={16} />
                      <span>
                        {platform.id === "macos"
                          ? locale === "en"
                            ? `Download .pkg · ${macArch === "arm64" ? "Apple Silicon" : "Intel"}`
                            : `下载 .pkg · ${macArch === "arm64" ? "Apple Silicon" : "Intel"}`
                          : locale === "en"
                            ? `Download .exe · ${editionLabels[activeWindowsEdition].name}`
                            : `下载 .exe · ${editionLabels[activeWindowsEdition].name}`}
                      </span>
                    </a>

                    {platform.id === "macos" && altMacArtifact ? (
                      <p className="mt-4">
                        <a
                          className="tnum font-mono text-micro text-muted transition-colors hover:text-ink hover:underline"
                          href={altMacArtifact.url}
                          onClick={() =>
                            handleInstallerClick(
                              `macOS · ${macArch === "arm64" ? "Intel" : "Apple Silicon"} (.pkg)`,
                              altMacArtifact.url,
                            )
                          }
                        >
                          {macArch === "arm64"
                            ? locale === "en"
                              ? `Intel build · .pkg · ${altMacSize}`
                              : `Intel 版 · .pkg · ${altMacSize}`
                            : locale === "en"
                              ? `Apple Silicon build · .pkg · ${altMacSize}`
                              : `Apple Silicon 版 · .pkg · ${altMacSize}`}
                        </a>
                      </p>
                    ) : null}

                    {platform.id === "windows" && windowsEditions.length > 1 ? (
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5">
                        {windowsEditions
                          .filter((edition) => edition !== activeWindowsEdition)
                          .map((edition) => {
                            const other = windowsArtifactOf(edition);
                            if (!other) return null;
                            return (
                              <a
                                key={edition}
                                className="tnum font-mono text-micro text-muted transition-colors hover:text-ink hover:underline"
                                href={other.url}
                                onClick={() =>
                                  handleInstallerClick(
                                    `Windows · ${editionLabels[edition].name} (.exe)`,
                                    other.url,
                                  )
                                }
                              >
                                {`${editionLabels[edition].name} · ${(other.size / 1_000_000).toFixed(0)} MB`}
                              </a>
                            );
                          })}
                      </div>
                    ) : null}
                  </>
                ) : status === "loading" ? (
                  <span
                    className="block h-12 w-full max-w-[260px] motion-safe:animate-pulse rounded-full bg-mist"
                    aria-hidden="true"
                  />
                ) : (
                  <a
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                    href={`${GITHUB}/releases`}
                    onClick={() => trackOutboundCta("github_repo", locale)}
                  >
                    {release ? copy.noPlatform : copy.releases}
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Understated Windows edition note & signing disclosure */}
      <div className="mt-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-8">
          <p className="max-w-4xl text-caption leading-6 text-muted">
            <span className="font-medium text-ink">
              {copy.windowsNoteTitle}
            </span>
            {copy.windowsNote}
          </p>
          <a
            className="group inline-flex shrink-0 items-center gap-1.5 text-caption font-medium text-accent transition-colors hover:text-ink"
            href={
              locale === "en" ? "/en/docs/faq/install/" : "/docs/faq/install/"
            }
          >
            {copy.windowsGuide}
            <Icon
              name="arrow-forward"
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </a>
        </div>
        <p className="mt-3 text-micro leading-relaxed text-muted">
          {copy.signingNote}
        </p>
      </div>

      {downloaded ? (
        <DownloadThankYouModal
          installer={downloaded}
          locale={locale}
          copy={copy}
          onClose={() => setDownloaded(null)}
        />
      ) : null}
    </section>
  );
}

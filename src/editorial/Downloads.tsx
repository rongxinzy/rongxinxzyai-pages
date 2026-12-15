import { useState } from "react";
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

type DownloadPlatform = Exclude<SitePlatform, "macosIntel">;

const PLATFORM_ICONS: Record<DownloadPlatform, "apple" | "windows"> = {
  macos: "apple",
  windows: "windows",
};

type WindowsEdition = "lite" | "cpu" | "cuda";

const WINDOWS_EDITIONS: WindowsEdition[] = ["lite", "cpu", "cuda"];

const WINDOWS_EDITION_LABELS: Record<
  SiteLocale,
  Record<WindowsEdition, { name: string; note: string }>
> = {
  "zh-CN": {
    lite: { name: "轻量版", note: "不含本地推理" },
    cpu: { name: "CPU 版", note: "内置 CPU / Vulkan 本地推理" },
    cuda: {
      name: "CUDA 版",
      note: "RTX 40 系列显卡加速，显卡不可用时回退 CPU",
    },
  },
  en: {
    lite: { name: "Lite", note: "No local inference" },
    cpu: { name: "CPU", note: "CPU / Vulkan local inference built in" },
    cuda: {
      name: "CUDA",
      note: "RTX 40-series GPU acceleration, CPU fallback",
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
  const editionLabels = WINDOWS_EDITION_LABELS[locale];

  function windowsArtifactOf(edition: WindowsEdition) {
    if (!release) return undefined;
    if (edition === "cpu") return release.artifacts.windowsCpu;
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
      ext: ".dmg",
      capability:
        locale === "en" ? "llama.cpp built in" : "内置 llama.cpp 本地推理",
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

      {/* Single calm top hairline bar: version + signing assurance + release notes */}
      <div
        className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-hairline py-3.5"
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
          <span className="hidden text-muted/40 sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="text-caption text-muted">
            {copy.downloadAssurance}
          </span>
        </div>

        <a
          className="inline-flex items-center gap-1 text-caption font-medium text-accent hover:underline"
          href={`${GITHUB}/releases`}
        >
          {copy.releases}
          <Icon name="arrow-forward" size={14} />
        </a>
      </div>

      <div
        className="mt-7 grid gap-5 sm:grid-cols-2"
        aria-busy={status === "loading"}
      >
        {platforms.map((platform) => {
          const artifact = artifactOf(platform.id);
          const size = sizeOf(platform.id);
          const isPreferred =
            preferredPlatform !== undefined &&
            platform.id === preferredPlatform;
          return (
            <article
              className={cn(
                "flex flex-col rounded-2xl border bg-ground p-7 md:p-9",
                isPreferred ? "border-accent/45" : "border-hairline",
              )}
              key={platform.id}
            >
              <div className="flex-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Icon
                      name={PLATFORM_ICONS[platform.id]}
                      size={22}
                      className={isPreferred ? "text-accent" : "text-ink"}
                    />
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      {platform.title}
                    </h3>
                  </div>
                  {isPreferred ? (
                    <span className="font-mono text-micro font-medium text-accent">
                      {locale === "en" ? "Recommended" : "推荐"}
                    </span>
                  ) : null}
                </div>

                {platform.id === "macos" ? (
                  <div className="mt-5">
                    <div
                      role="group"
                      aria-label={
                        locale === "en"
                          ? "macOS architecture"
                          : "macOS 芯片架构"
                      }
                      className="inline-flex rounded-lg bg-mist p-1"
                    >
                      <button
                        type="button"
                        aria-pressed={macArch === "arm64"}
                        onClick={() => setMacArch("arm64")}
                        className={cn(
                          "rounded-md border px-3 py-1 text-micro transition-colors",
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
                          "rounded-md border px-3 py-1 text-micro transition-colors",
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
                  <div className="mt-5">
                    <div
                      role="group"
                      aria-label={
                        locale === "en" ? "Windows edition" : "Windows 版本"
                      }
                      className="inline-flex rounded-lg bg-mist p-1"
                    >
                      {windowsEditions.map((edition) => (
                        <button
                          key={edition}
                          type="button"
                          aria-pressed={activeWindowsEdition === edition}
                          onClick={() => setWindowsEdition(edition)}
                          className={cn(
                            "rounded-md border px-3 py-1 text-micro transition-colors",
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
                  <p className="mt-4 font-mono text-micro text-muted">
                    {platform.detail}
                  </p>
                )}

                <div className="mt-5 space-y-1.5">
                  <p
                    className={cn(
                      "text-sm leading-6",
                      platform.isCaution ? "text-caution" : "text-muted",
                    )}
                  >
                    {platform.capability}
                  </p>
                  <p className="tnum font-mono text-micro text-muted">
                    {platform.ext}
                    {size ? ` · ${copy.sizeLabel} ${size}` : ""}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                {artifact ? (
                  <>
                    <a
                      className={cn(
                        "inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors",
                        isPreferred
                          ? "bg-ink text-ground hover:bg-ink/90"
                          : "border border-hairline bg-ground text-ink hover:border-ink/30 hover:bg-mist",
                      )}
                      href={artifact.url}
                      aria-label={`${copy.headerDownload} ${platform.title} ${platform.detail}`}
                    >
                      <Icon name="download" size={16} />
                      <span>
                        {platform.id === "macos"
                          ? locale === "en"
                            ? `Download .dmg · ${macArch === "arm64" ? "Apple Silicon" : "Intel"}`
                            : `下载 .dmg · ${macArch === "arm64" ? "Apple Silicon" : "Intel"}`
                          : locale === "en"
                            ? `Download .exe · ${editionLabels[activeWindowsEdition].name}`
                            : `下载 .exe · ${editionLabels[activeWindowsEdition].name}`}
                      </span>
                    </a>

                    {platform.id === "macos" && altMacArtifact ? (
                      <p className="mt-3 text-center">
                        <a
                          className="text-micro text-muted transition-colors hover:text-ink hover:underline"
                          href={altMacArtifact.url}
                        >
                          {macArch === "arm64"
                            ? locale === "en"
                              ? `Intel build · .dmg · ${altMacSize}`
                              : `Intel 版 · .dmg · ${altMacSize}`
                            : locale === "en"
                              ? `Apple Silicon build · .dmg · ${altMacSize}`
                              : `Apple Silicon 版 · .dmg · ${altMacSize}`}
                        </a>
                      </p>
                    ) : null}

                    {platform.id === "windows" && windowsEditions.length > 1 ? (
                      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                        {windowsEditions
                          .filter((edition) => edition !== activeWindowsEdition)
                          .map((edition) => {
                            const other = windowsArtifactOf(edition);
                            if (!other) return null;
                            return (
                              <a
                                key={edition}
                                className="text-micro text-muted transition-colors hover:text-ink hover:underline"
                                href={other.url}
                              >
                                {locale === "en"
                                  ? `${editionLabels[edition].name} · ${(other.size / 1_000_000).toFixed(0)} MB`
                                  : `${editionLabels[edition].name} · ${(other.size / 1_000_000).toFixed(0)} MB`}
                              </a>
                            );
                          })}
                      </div>
                    ) : null}
                  </>
                ) : status === "loading" ? (
                  <span
                    className="block h-11 w-full motion-safe:animate-pulse rounded-full bg-mist"
                    aria-hidden="true"
                  />
                ) : (
                  <a
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                    href={`${GITHUB}/releases`}
                  >
                    {release ? copy.noPlatform : copy.releases}
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Quiet inline Windows edition note & signing disclosure (no heavy box) */}
      <div className="mt-8 border-t border-hairline pt-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-8">
          <p className="max-w-4xl text-caption leading-6 text-muted">
            <span className="font-medium text-ink">{copy.windowsNoteTitle}</span>
            {copy.windowsNote}
          </p>
          <a
            className="inline-flex shrink-0 items-center gap-1 text-caption font-medium text-accent hover:underline"
            href={
              locale === "en" ? "/en/docs/faq/install/" : "/docs/faq/install/"
            }
          >
            {copy.windowsGuide}
            <Icon name="arrow-forward" size={14} />
          </a>
        </div>
        <p className="mt-3 text-micro leading-relaxed text-muted">
          {copy.signingNote}
        </p>
      </div>
    </section>
  );
}

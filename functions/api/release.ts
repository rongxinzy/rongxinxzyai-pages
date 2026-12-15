const DOWNLOAD_HOST = "downloads.rongxzyai.com";
const VELOPACK_BASE_URL = `https://${DOWNLOAD_HOST}/v2/velopack`;
const SUCCESS_CACHE_CONTROL = "public, max-age=300, s-maxage=300, stale-while-revalidate=86400";

type ArtifactTarget = {
  name: "macos" | "macosIntel" | "windows" | "windowsCuda";
  channel: string;
  installerName: string;
  extension: ".pkg" | ".exe";
};

type ReleaseArtifact = {
  url: string;
  size: number;
};

type ReleasePayload = {
  version: string;
  artifact: ReleaseArtifact;
};

type VelopackAsset = {
  Type?: unknown;
  Version?: unknown;
};

const ARTIFACT_TARGETS: ArtifactTarget[] = [
  {
    name: "windows",
    channel: "win-x64-lite-stable",
    installerName: "ZhiYuanAgent-win-x64-lite-stable-Setup.exe",
    extension: ".exe",
  },
  {
    name: "windowsCuda",
    channel: "win-x64-cuda-stable",
    installerName: "ZhiYuanAgent-win-x64-cuda-stable-Setup.exe",
    extension: ".exe",
  },
  {
    name: "macos",
    channel: "osx-arm64-lite-stable",
    installerName: "ZhiYuanAgent-osx-arm64-lite-stable-Setup.pkg",
    extension: ".pkg",
  },
  {
    name: "macosIntel",
    channel: "osx-x64-lite-stable",
    installerName: "ZhiYuanAgent-osx-x64-lite-stable-Setup.pkg",
    extension: ".pkg",
  },
];

function json(data: unknown, init: ResponseInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", init.status && init.status >= 400 ? "no-store" : SUCCESS_CACHE_CONTROL);

  return new Response(JSON.stringify(data), { ...init, headers });
}

type ParsedSemver = {
  major: number;
  minor: number;
  patch: number;
  prerelease: Array<number | string>;
};

function parseSemver(version: string): ParsedSemver | null {
  const withoutBuild = version.split("+", 1)[0];
  const dashIndex = withoutBuild.indexOf("-");
  const core = dashIndex === -1 ? withoutBuild : withoutBuild.slice(0, dashIndex);
  const pre = dashIndex === -1 ? "" : withoutBuild.slice(dashIndex + 1);

  const coreParts = core.split(".");
  if (coreParts.length !== 3 || coreParts.some((part) => !/^\d+$/.test(part))) {
    return null;
  }

  const [major, minor, patch] = coreParts.map((part) => Number(part));
  const prerelease = pre
    ? pre.split(".").map((part) => (/^\d+$/.test(part) ? Number(part) : part))
    : [];

  return { major, minor, patch, prerelease };
}

function compareSemver(left: string, right: string): number {
  const a = parseSemver(left);
  const b = parseSemver(right);
  if (!a || !b) return left.localeCompare(right);

  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  if (a.patch !== b.patch) return a.patch - b.patch;

  if (a.prerelease.length === 0 && b.prerelease.length === 0) return 0;
  if (a.prerelease.length === 0) return 1;
  if (b.prerelease.length === 0) return -1;

  const length = Math.max(a.prerelease.length, b.prerelease.length);
  for (let i = 0; i < length; i++) {
    const aPart = a.prerelease[i];
    const bPart = b.prerelease[i];
    if (aPart === undefined) return -1;
    if (bPart === undefined) return 1;
    if (aPart === bPart) continue;
    if (typeof aPart === "number" && typeof bPart === "number") return aPart - bPart;
    if (typeof aPart === "number") return -1;
    if (typeof bPart === "number") return 1;
    return aPart < bPart ? -1 : 1;
  }
  return 0;
}

function extractLatestFullVersion(feed: unknown, target: ArtifactTarget): string {
  if (typeof feed !== "object" || feed === null) {
    throw new Error(`The ${target.name} Velopack feed is invalid.`);
  }

  const assets = (feed as Record<string, unknown>).Assets;
  if (!Array.isArray(assets)) {
    throw new Error(`The ${target.name} Velopack feed is missing Assets.`);
  }

  const versions = assets
    .filter((asset): asset is VelopackAsset => typeof asset === "object" && asset !== null)
    .filter(
      (asset) =>
        asset.Type === "Full" &&
        typeof asset.Version === "string" &&
        asset.Version.length > 0,
    )
    .map((asset) => asset.Version as string);

  if (versions.length === 0) {
    throw new Error(`The ${target.name} Velopack feed has no Full release.`);
  }

  versions.sort((left, right) => compareSemver(right, left));
  return versions[0];
}

function validateInstallerUrl(rawUrl: string, target: ArtifactTarget): string {
  const url = new URL(rawUrl);
  if (
    url.protocol !== "https:" ||
    url.hostname !== DOWNLOAD_HOST ||
    !url.pathname.endsWith(target.extension)
  ) {
    throw new Error(`The ${target.name} installer URL did not pass validation.`);
  }
  return url.toString();
}

async function fetchRelease(target: ArtifactTarget): Promise<ReleasePayload> {
  const feedUrl = `${VELOPACK_BASE_URL}/${target.channel}/releases.${target.channel}.json`;
  const installerUrl = validateInstallerUrl(
    `${VELOPACK_BASE_URL}/${target.channel}/${target.installerName}`,
    target,
  );

  const [feedResponse, headResponse] = await Promise.all([
    fetch(feedUrl, { headers: { Accept: "application/json" } }),
    fetch(installerUrl, { method: "HEAD" }),
  ]);

  if (!feedResponse.ok) {
    throw new Error(`The ${target.name} Velopack feed responded with ${feedResponse.status}.`);
  }
  if (!headResponse.ok) {
    throw new Error(`The ${target.name} installer responded with ${headResponse.status}.`);
  }

  const contentLength = headResponse.headers.get("content-length");
  const size = contentLength ? Number(contentLength) : NaN;
  if (!Number.isSafeInteger(size) || size <= 0) {
    throw new Error(`The ${target.name} installer is missing a valid content-length.`);
  }

  const version = extractLatestFullVersion(await feedResponse.json(), target);
  return {
    version,
    artifact: { url: installerUrl, size },
  };
}

export async function onRequestGet(): Promise<Response> {
  try {
    const [windows, windowsCuda, macos, macosIntel] = await Promise.all([
      fetchRelease(ARTIFACT_TARGETS[0]),
      fetchRelease(ARTIFACT_TARGETS[1]).catch(() => null),
      fetchRelease(ARTIFACT_TARGETS[2]).catch(() => null),
      fetchRelease(ARTIFACT_TARGETS[3]).catch(() => null),
    ]);

    const withVersion = (release: ReleasePayload) => ({ ...release.artifact, version: release.version });
    const artifacts: Record<string, ReleaseArtifact & { version: string }> = {
      windows: withVersion(windows),
    };
    if (windowsCuda?.version === windows.version) artifacts.windowsCuda = withVersion(windowsCuda);
    // Platforms can ship in stages, so macOS serves its own latest stable release.
    if (macos) artifacts.macos = withVersion(macos);
    if (macosIntel) artifacts.macosIntel = withVersion(macosIntel);

    return json({
      version: windows.version,
      artifacts,
    });
  } catch {
    return json({ error: "Unable to load the current release." }, { status: 502 });
  }
}

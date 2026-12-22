import { useEffect, useState } from "react";
import type {
  SiteRelease,
  SiteReleaseArtifact,
  SiteReleaseStatus,
} from "./site-types";

const DOWNLOAD_HOST = "downloads.rongxzyai.com";
const RELEASE_ENDPOINT = "/api/release";
const RELEASE_TIMEOUT_MS = 12_000;

export function isReleaseArtifact(value: unknown): value is SiteReleaseArtifact {
  if (typeof value !== "object" || value === null) return false;
  const artifact = value as Record<string, unknown>;
  if (typeof artifact.url !== "string" || typeof artifact.size !== "number")
    return false;

  try {
    const url = new URL(artifact.url);
    return (
      url.protocol === "https:" &&
      url.hostname === DOWNLOAD_HOST &&
      Number.isSafeInteger(artifact.size) &&
      artifact.size > 0
    );
  } catch {
    return false;
  }
}

export function isRelease(value: unknown): value is SiteRelease {
  if (typeof value !== "object" || value === null) return false;
  const release = value as Record<string, unknown>;
  if (typeof release.version !== "string" || release.version.length === 0)
    return false;
  if (typeof release.artifacts !== "object" || release.artifacts === null)
    return false;

  const artifacts = release.artifacts as Record<string, unknown>;
  return (
    isReleaseArtifact(artifacts.windows) &&
    (artifacts.windowsCpu === undefined ||
      isReleaseArtifact(artifacts.windowsCpu)) &&
    (artifacts.windowsCuda === undefined ||
      isReleaseArtifact(artifacts.windowsCuda)) &&
    (artifacts.macos === undefined || isReleaseArtifact(artifacts.macos)) &&
    (artifacts.macosIntel === undefined ||
      isReleaseArtifact(artifacts.macosIntel))
  );
}

export function useSiteRelease(): {
  release: SiteRelease | null;
  releaseStatus: SiteReleaseStatus;
} {
  const [release, setRelease] = useState<SiteRelease | null>(null);
  const [releaseStatus, setReleaseStatus] =
    useState<SiteReleaseStatus>("loading");

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      setReleaseStatus("unavailable");
      controller.abort();
    }, RELEASE_TIMEOUT_MS);

    async function loadRelease() {
      try {
        const response = await fetch(RELEASE_ENDPOINT, {
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });
        if (!response.ok) {
          setReleaseStatus("unavailable");
          return;
        }

        const payload: unknown = await response.json();
        if (!isRelease(payload)) {
          setReleaseStatus("unavailable");
          return;
        }

        setRelease(payload);
        setReleaseStatus("ready");
      } catch {
        if (!controller.signal.aborted) setReleaseStatus("unavailable");
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void loadRelease();
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return { release, releaseStatus };
}

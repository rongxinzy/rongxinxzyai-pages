import { useState } from "react";
import { getMarketingRoute } from "./routing/marketing";
import { EditorialSite } from "./editorial/Site";
import { useSiteRelease } from "./shared/release";
import type { SitePlatform } from "./shared/site-types";

function detectPlatform(): Exclude<SitePlatform, "macosIntel"> | undefined {
  const agent = navigator.userAgent.toLowerCase();
  // Desktop-mode iPadOS reports a Mac user agent; none of these packages run on mobile.
  if (
    /android|iphone|ipad|ipod/.test(agent) ||
    (agent.includes("mac") && navigator.maxTouchPoints > 1)
  )
    return undefined;
  if (agent.includes("mac")) return "macos";
  if (agent.includes("windows")) return "windows";
  return undefined;
}

export default function App() {
  const route = getMarketingRoute();
  const { release, releaseStatus } = useSiteRelease();
  const [preferredPlatform] = useState(detectPlatform);

  return (
    <EditorialSite
      locale={route.locale}
      page={route.page}
      release={release}
      releaseStatus={releaseStatus}
      preferredPlatform={preferredPlatform}
    />
  );
}

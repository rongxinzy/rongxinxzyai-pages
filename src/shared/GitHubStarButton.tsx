import { useEffect, useState } from "react";
import type { EditorialCopy } from "../editorial/copy";
import { GITHUB } from "../editorial/copy";
import { cn } from "../lib/utils";
import type { SiteLocale } from "./site-types";
import { trackOutboundCta } from "./analytics";
import { fetchGitHubStarCount, readCachedStarCount } from "./github-stars";

export function GitHubMark({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.35.96.11-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function useGitHubStarCount(): number | null {
  const [count, setCount] = useState<number | null>(() => readCachedStarCount());

  useEffect(() => {
    let active = true;
    void fetchGitHubStarCount().then((nextCount) => {
      if (active && nextCount !== null) {
        setCount(nextCount);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return count;
}

export type GitHubStarButtonVariant = "solid" | "header" | "hero";

export function GitHubStarButton({
  locale,
  copy,
  variant = "solid",
  showLabelOnMobile = false,
  className,
}: {
  locale: SiteLocale;
  copy: EditorialCopy;
  variant?: GitHubStarButtonVariant;
  showLabelOnMobile?: boolean;
  className?: string;
}) {
  const count = useGitHubStarCount();
  const formattedCount = count !== null ? count.toLocaleString(locale) : null;
  const ariaLabel =
    formattedCount === null
      ? copy.roadmapStarAria
      : copy.roadmapStarCountAria.replace("{count}", formattedCount);

  const onStarClick = () => {
    trackOutboundCta("github_star", locale);
  };

  if (variant === "header") {
    return (
      <a
        href={GITHUB}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        onClick={onStarClick}
        className={cn(
          "inline-flex shrink-0 items-stretch overflow-hidden rounded-full border border-hairline bg-ground/80 text-[13px] font-medium text-ink transition-colors duration-200 ease-out hover:border-ink/25 hover:bg-mist/80",
          className,
        )}
      >
        <span
          className={cn(
            "inline-flex items-center gap-1.5 py-1.5",
            showLabelOnMobile ? "px-3" : "px-2.5 sm:px-3",
          )}
        >
          <GitHubMark size={14} />
          <span className={showLabelOnMobile ? undefined : "hidden sm:inline"}>
            {copy.star}
          </span>
        </span>
        {formattedCount !== null ? (
          <span className="tnum inline-flex items-center border-l border-hairline bg-mist/70 px-2 py-1.5 font-mono text-[12px] text-ink/85 sm:px-2.5">
            {formattedCount}
          </span>
        ) : null}
      </a>
    );
  }

  if (variant === "hero") {
    return (
      <a
        href={GITHUB}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        onClick={onStarClick}
        className={cn(
          "inline-flex shrink-0 items-stretch overflow-hidden rounded-full border border-hairline bg-ground/75 text-[15px] font-medium text-ink transition-colors duration-200 hover:border-ink/30 hover:bg-surface",
          className,
        )}
      >
        <span className="inline-flex items-center gap-2 px-6 py-3.5">
          <GitHubMark size={16} />
          <span>{copy.roadmapStar}</span>
        </span>
        {formattedCount !== null ? (
          <span className="tnum inline-flex items-center border-l border-hairline bg-mist/75 px-4 font-mono text-sm text-ink/85">
            {formattedCount}
          </span>
        ) : null}
      </a>
    );
  }

  return (
    <a
      className={cn(
        "roadmap-star inline-flex shrink-0 items-stretch overflow-hidden rounded-full text-sm font-medium shadow-[0_1px_2px_rgb(9_13_22/0.2),0_8px_24px_rgb(9_13_22/0.12)] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
      href={GITHUB}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={onStarClick}
    >
      <span className="inline-flex items-center gap-2 px-4 py-2.5">
        <GitHubMark size={16} />
        {copy.roadmapStar}
      </span>
      {formattedCount !== null ? (
        <span className="roadmap-star-count tnum inline-flex items-center px-3.5">
          {formattedCount}
        </span>
      ) : null}
    </a>
  );
}

export function ArticleStarCallout({
  locale,
  copy,
  className,
}: {
  locale: SiteLocale;
  copy: EditorialCopy;
  className?: string;
}) {
  return (
    <aside
      aria-label={copy.articleStarTitle}
      className={cn(
        "mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-hairline bg-mist/60 px-5 py-4 sm:flex-row sm:items-center",
        className,
      )}
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">{copy.articleStarTitle}</p>
        <p className="mt-1 text-caption leading-5 text-muted">
          {copy.articleStarLead}
        </p>
      </div>
      <GitHubStarButton locale={locale} copy={copy} variant="solid" />
    </aside>
  );
}

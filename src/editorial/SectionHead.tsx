import type { ReactNode } from "react";
import { cn } from "../lib/utils";

/* 全站区块标题的唯一写法：冰川蓝索引标 + 建筑级主标题 + 导语。
   所有颜色均走语义 token，在 .chamber-dark 暗厅内自动切换为雪白墨色与冰霜蓝。 */
export function SectionHead({
  id,
  overline,
  title,
  lead,
  align = "start",
  tone = "default",
  serif = false,
  className,
  children,
}: {
  id: string;
  overline?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "start" | "center";
  tone?: "default" | "chamber";
  serif?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <header
      className={cn(
        centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        tone === "chamber" && "chamber-dark",
        className,
      )}
    >
      {overline ? (
        <p
          className={cn(
            "flex items-center gap-3 font-mono text-micro font-medium uppercase tracking-[0.18em] text-accent",
            centered && "justify-center",
          )}
        >
          <span
            className="h-px w-5 shrink-0 bg-accent/50"
            aria-hidden="true"
          />
          <span>{overline}</span>
          {centered ? (
            <span
              className="h-px w-5 shrink-0 bg-accent/50"
              aria-hidden="true"
            />
          ) : null}
        </p>
      ) : null}
      <h2
        id={id}
        className={cn(
          "section-heading-title text-[clamp(32px,4vw,52px)] text-ink",
          serif
            ? "font-serif font-medium leading-[1.15] tracking-[-0.012em]"
            : "font-semibold leading-[1.1] tracking-[-0.032em]",
          overline ? "mt-5" : "",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-5 max-w-[46ch] text-pretty text-base leading-[1.75] text-muted md:text-[17px] md:leading-[1.8]",
            centered && "mx-auto",
          )}
        >
          {lead}
        </p>
      ) : null}
      {children}
    </header>
  );
}

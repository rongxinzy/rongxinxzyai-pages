import type { ReactNode } from "react";
import { cn } from "../lib/utils";

/* 全站区块标题的唯一写法：小标签 + 标题 + 导语。
   小标签是导航用的定位标记，字号走 text-micro，颜色是唯一品牌色。 */
export function SectionHead({
  id,
  overline,
  title,
  lead,
  align = "start",
  className,
  children,
}: {
  id: string;
  overline?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "start" | "center";
  className?: string;
  children?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <header
      className={cn(
        centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className,
      )}
    >
      {overline ? (
        <p
          className={cn(
            "flex items-start gap-2.5 font-mono text-micro font-medium uppercase tracking-[0.16em] text-accent/90",
            centered && "justify-center",
          )}
        >
          <span className="mt-[0.75em] h-px w-4 shrink-0 bg-current/55" aria-hidden="true" />
          {overline}
          {centered ? (
            <span className="mt-[0.75em] h-px w-4 shrink-0 bg-current/55" aria-hidden="true" />
          ) : null}
        </p>
      ) : null}
      <h2
        id={id}
        className={cn(
          "text-balance text-[clamp(30px,3.8vw,46px)] font-semibold leading-[1.12] tracking-[-0.03em] text-ink",
          overline ? "mt-4" : "",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-5 max-w-[46ch] text-pretty text-base leading-7 text-muted md:text-[17px] md:leading-[1.75]",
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

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  kicker: string;
  heading: string;
  sub?: string;
  className?: string;
  align?: "start" | "center";
  aside?: ReactNode;
}

export function SectionHeading({ kicker, heading, sub, className, align = "start", aside }: SectionHeadingProps) {
  return (
    <div className={cn("flex w-full flex-col gap-3 md:flex-row md:items-end md:justify-between", className)}>
      <div className={cn("flex flex-col gap-2.5", align === "center" && "items-center text-center")}>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 border-2 border-line bg-[var(--coral)]" aria-hidden="true" />
          <span className="tag tag-ar border-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">{kicker}</span>
        </div>
        <h2 className="text-[clamp(1.75rem,4.2vw,2.5rem)] leading-tight">{heading}</h2>
        {sub ? <p className="max-w-[62ch] text-[14.5px] leading-relaxed text-[var(--muted)]">{sub}</p> : null}
      </div>
      {aside ? <div className="hidden shrink-0 pb-2 md:block">{aside}</div> : null}
    </div>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "lilac" | "coral" | "teal" | "butter";

const TONE_STYLE: Record<Tone, string> = {
  lilac: "color-mix(in srgb, var(--lilac) 55%, #FFFBF0)",
  coral: "color-mix(in srgb, var(--coral) 24%, #FFFBF0)",
  teal: "color-mix(in srgb, var(--teal) 24%, #FFFBF0)",
  butter: "color-mix(in srgb, var(--butter) 50%, #FFFBF0)",
};

interface PixelWindowProps {
  title: string;
  children: ReactNode;
  tone?: Tone;
  right?: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function PixelWindow({
  title,
  children,
  tone = "lilac",
  right,
  className,
  bodyClassName,
}: PixelWindowProps) {
  return (
    <div className={cn("px-window", className)}>
      <div className="px-titlebar" style={{ background: TONE_STYLE[tone] }}>
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="px-dots" aria-hidden="true">
            <span className="px-dot" style={{ background: "var(--coral)" }} />
            <span className="px-dot" style={{ background: "var(--butter)" }} />
            <span className="px-dot" style={{ background: "var(--teal)" }} />
          </span>
          <span className="px-label truncate" title={title}>
            {title}
          </span>
        </div>
        {right ? <div className="flex shrink-0 items-center gap-2">{right}</div> : null}
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

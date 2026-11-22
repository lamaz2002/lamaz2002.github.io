import { useEffect, useRef } from "react";
import { PixelIcon } from "@/components/pixel/PixelIcon";
import { PixelWindow } from "@/components/pixel/PixelWindow";
import { useSite } from "@/contexts/SiteContext";
import type { Content } from "@/data/content";

export type Project = Content["projects"]["items"][number];

const ACCENT: Record<string, string> = {
  coral: "var(--coral)",
  teal: "var(--teal)",
  lilac: "var(--lilac)",
};

const ICON: Record<string, "cap" | "chart" | "heart"> = {
  retina: "cap",
  finwise: "chart",
  caring: "heart",
};

interface ProjectDialogProps {
  project: Project;
  onClose: () => void;
  onOpenStories?: () => void;
}

export function ProjectDialog({ project, onClose, onOpenStories }: ProjectDialogProps) {
  const { content, play } = useSite();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !cardRef.current) return;
      const focusable = cardRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const accent = ACCENT[project.accent] ?? "var(--teal)";

  return (
    <div
      className="modal-backdrop"
      onMouseDown={event => {
        if (event.target === event.currentTarget) {
          play("close");
          onClose();
        }
      }}
    >
      <div
        ref={cardRef}
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
      >
        <PixelWindow
          title={`${project.id}.file`}
          tone={project.accent === "coral" ? "coral" : project.accent === "lilac" ? "lilac" : "teal"}
          className="shadow-[8px_8px_0_0_#07050f]"
          right={
            <button
              ref={closeRef}
              type="button"
              className="flex h-7 w-7 items-center justify-center border-[3px] border-line bg-[var(--panel)] text-[var(--ink)] hover:bg-[var(--coral)] hover:text-[#FFFBF0]"
              onClick={() => {
                play("close");
                onClose();
              }}
              aria-label={content.ui.close}
            >
              <PixelIcon name="close" size={12} />
            </button>
          }
        >
          <div className="modal-scroll">
            <div
              className="cover-grid flex items-end justify-between gap-4 border-b-[3px] border-line px-4 py-5"
              style={{ background: `color-mix(in srgb, ${accent} 32%, var(--panel))` }}
            >
              <div>
                <span className="px-label text-[8px] opacity-70">file {project.index}</span>
                <h3 id="project-dialog-title" className="mt-1.5 max-w-[26ch] text-[clamp(1.25rem,4vw,1.8rem)] leading-tight">
                  {project.title}
                </h3>
                <p className="mt-1 text-[12px] font-semibold opacity-80">{project.enTitle}</p>
              </div>
              <PixelIcon name={ICON[project.id] ?? "doc"} size={38} className="shrink-0 text-[#241C33] opacity-80" />
            </div>

            <div className="px-4 py-4 sm:px-5">
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="border-2 border-line bg-[var(--paper)] px-2.5 py-1.5">
                  <span className="text-[10.5px] font-semibold text-[var(--muted)]">{content.ui.period}</span>
                  <p className="text-[12.5px] font-bold">{project.period}</p>
                </div>
                <div className="border-2 border-line bg-[var(--paper)] px-2.5 py-1.5">
                  <span className="text-[10.5px] font-semibold text-[var(--muted)]">{content.ui.role}</span>
                  <p className="text-[12.5px] font-bold">{project.role}</p>
                </div>
              </div>

              <p className="mt-4 text-[14.5px] leading-relaxed">{project.summary}</p>

              <h4 className="mt-5 flex items-center gap-2 font-display text-[14px] font-extrabold">
                <span className="h-2.5 w-2.5 border-2 border-line bg-[var(--butter)]" aria-hidden="true" />
                {content.ui.deliverables}
              </h4>
              <ul className="mt-2 space-y-1.5">
                {project.bullets.map(bullet => (
                  <li key={bullet} className="flex gap-2 text-[13.5px] leading-relaxed">
                    <PixelIcon name="diamond" size={8} className="mt-2 shrink-0 text-[var(--teal)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-5 flex items-center gap-2 font-display text-[14px] font-extrabold">
                <span className="h-2.5 w-2.5 border-2 border-line bg-[var(--lilac)]" aria-hidden="true" />
                {content.ui.tags}
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              {project.id === "finwise" && onOpenStories ? (
                <button
                  type="button"
                  className="px-btn mt-5 w-full"
                  data-variant="teal"
                  onClick={() => {
                    play("open");
                    onClose();
                    window.setTimeout(() => {
                      document.getElementById("stories")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }, 80);
                  }}
                >
                  <PixelIcon name="doc" size={14} />
                  {content.projects.items[1].storiesCta ?? content.ui.viewDetails}
                </button>
              ) : null}
            </div>
          </div>
        </PixelWindow>
      </div>
    </div>
  );
}

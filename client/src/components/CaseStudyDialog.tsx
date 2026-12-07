import { useEffect, useRef } from "react";
import { PixelIcon } from "@/components/pixel/PixelIcon";
import { PixelWindow } from "@/components/pixel/PixelWindow";
import { useSite } from "@/contexts/SiteContext";
import type { Content } from "@/data/content";

export type ModernProject = Content["softwareProjects"]["items"][number];

interface CaseStudyDialogProps {
  project: ModernProject;
  onClose: () => void;
}

export function CaseStudyDialog({ project, onClose }: CaseStudyDialogProps) {
  const { content, play } = useSite();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const study = project.caseStudy;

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

  if (!study) return null;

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
        aria-labelledby="case-study-title"
      >
        <PixelWindow
          title="wudooh.case"
          tone="teal"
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
            <div className="cover-grid border-b-[3px] border-line bg-[color-mix(in_srgb,var(--teal)_30%,var(--panel))] px-4 py-5">
              <span className="px-label text-[8px] opacity-70">CASE_STUDY / WUDOOH</span>
              <h3 id="case-study-title" className="mt-2 text-[clamp(1.35rem,4vw,2rem)] leading-tight">
                {study.title}
              </h3>
              <p className="mt-1 text-[13px] font-semibold opacity-80">{study.subtitle}</p>
            </div>

            <div className="px-4 py-4 sm:px-5">
              <div className="grid gap-2 sm:grid-cols-3">
                {study.meta.map(item => (
                  <div key={item.label} className="border-2 border-line bg-[var(--paper)] px-2.5 py-2">
                    <span className="text-[10.5px] font-semibold text-[var(--muted)]">{item.label}</span>
                    <p className="mt-0.5 text-[12px] font-bold leading-relaxed">{item.value}</p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-[14.5px] leading-relaxed">{study.intro}</p>

              <div className="mt-5 space-y-5">
                {study.sections.map(section => (
                  <section key={section.heading}>
                    <h4 className="flex items-center gap-2 font-display text-[15px] font-extrabold">
                      <span className="h-2.5 w-2.5 border-2 border-line bg-[var(--butter)]" aria-hidden="true" />
                      {section.heading}
                    </h4>
                    <div className="mt-2 space-y-2 text-[13.5px] leading-relaxed">
                      {section.paragraphs.map(paragraph => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {section.bullets.length ? (
                      <ul className="mt-2 space-y-1.5">
                        {section.bullets.map(bullet => (
                          <li key={bullet} className="flex gap-2 text-[13.5px] leading-relaxed">
                            <PixelIcon name="diamond" size={8} className="mt-2 shrink-0 text-[var(--teal)]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>

              <div className="mt-5 border-2 border-line bg-[color-mix(in_srgb,var(--lilac)_28%,var(--panel))] p-3">
                <h4 className="font-display text-[14px] font-extrabold">{content.langName === "العربية" ? "الخطوة التالية" : "Next step"}</h4>
                <p className="mt-1.5 text-[13.5px] leading-relaxed">{study.nextStep}</p>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  className="px-btn flex-1"
                  data-variant="teal"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <PixelIcon name="arrow" size={13} />
                  {project.liveLabel}
                </a>
                <a
                  className="px-btn flex-1"
                  data-variant="butter"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <PixelIcon name="doc" size={13} />
                  {project.githubLabel}
                </a>
              </div>
              {project.guideUrl && project.prototypeUrl ? (
                <>
                  <h4 className="mt-5 flex items-center gap-2 font-display text-[14px] font-extrabold">
                    <span className="h-2.5 w-2.5 border-2 border-line bg-[var(--coral)]" aria-hidden="true" />
                    {content.langName === "العربية" ? "مكملات المشروع" : "Project artefacts"}
                  </h4>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <a
                      className="px-btn"
                      data-size="sm"
                      data-variant="coral"
                      href={project.guideUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <PixelIcon name="doc" size={12} />
                      {project.guideLabel}
                    </a>
                    <a
                      className="px-btn"
                      data-size="sm"
                      data-variant="butter"
                      href={project.prototypeUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <PixelIcon name="nodes" size={12} />
                      {project.prototypeLabel}
                    </a>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </PixelWindow>
      </div>
    </div>
  );
}

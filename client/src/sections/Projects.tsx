import { useState } from "react";
import { PixelIcon } from "@/components/pixel/PixelIcon";
import { ProjectDialog, type Project } from "@/components/ProjectDialog";
import { Reveal } from "@/components/pixel/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useSite } from "@/contexts/SiteContext";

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

export function Projects() {
  const { content, play } = useSite();
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const open = (project: Project) => {
    play("open");
    setOpenProject(project);
  };

  return (
    <section id="projects" className="border-b-[3px] border-line py-12 md:py-16">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            kicker={content.projects.kicker}
            heading={content.projects.heading}
            sub={content.projects.sub}
            aside={
              <div className="flex items-center gap-3 text-[var(--muted)]">
                <span className="px-label text-[9px]">03 files</span>
                <PixelIcon name="folder" size={38} className="text-[var(--teal)]" />
              </div>
            }
          />
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.projects.items.map((project, index) => (
            <Reveal key={project.id} delay={index * 70} className="h-full">
              <button
                type="button"
                onClick={() => open(project)}
                className="project-card px-panel block h-full w-full overflow-hidden text-start"
                aria-label={`${project.title} — ${content.ui.openProject}`}
              >
                <div
                  className="cover-grid relative h-[142px] border-b-[3px] border-line"
                  style={{ background: `color-mix(in srgb, ${ACCENT[project.accent]} 34%, var(--panel))` }}
                >
                  <span
                    className="absolute inset-0 grid place-items-center font-display text-[92px] font-extrabold leading-none text-[#241C33] opacity-[0.13]"
                    aria-hidden="true"
                  >
                    {project.index}
                  </span>
                  <span className="px-label absolute top-3 start-3 text-[8px] text-[#241C33] opacity-70">
                    file_{project.id}
                  </span>
                  <span className="absolute top-3 end-3 border-2 border-line bg-[var(--panel)] px-1.5 py-0.5 text-[10.5px] font-bold text-[var(--ink)]">
                    {project.kind}
                  </span>
                  <PixelIcon
                    name={ICON[project.id] ?? "doc"}
                    size={34}
                    className="absolute bottom-3.5 end-4 text-[#241C33]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[11.5px] font-semibold text-[var(--muted)]">{project.period}</span>
                  <h3 className="mt-1 text-[19px] leading-snug">{project.title}</h3>
                  <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-[var(--muted)]">{project.summary}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 2 ? <span className="tag">+{project.tags.length - 2}</span> : null}
                  </div>

                  <span className="mt-auto flex items-center justify-between gap-2 pt-4">
                    <span className="font-display text-[13px] font-bold">{content.ui.openProject}</span>
                    <PixelIcon name="arrow" size={12} className="text-[var(--coral)]" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-4 text-[12px] text-[var(--muted)]">{content.projects.openHint}</p>
      </div>

      {openProject ? (
        <ProjectDialog
          project={openProject}
          onClose={() => setOpenProject(null)}
          onOpenStories={() => setOpenProject(null)}
        />
      ) : null}
    </section>
  );
}

import { useState } from "react";
import { CaseStudyDialog, type ModernProject } from "@/components/CaseStudyDialog";
import { PixelIcon, type PixelIconName } from "@/components/pixel/PixelIcon";
import { Reveal } from "@/components/pixel/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useSite } from "@/contexts/SiteContext";

export function SoftwareProjects() {
  const { content, play } = useSite();
  const section = content.softwareProjects;
  const [openProject, setOpenProject] = useState<ModernProject | null>(null);

  const openCaseStudy = (project: ModernProject) => {
    if (!project.caseStudy) return;
    play("open");
    setOpenProject(project);
  };

  return (
    <section
      id="software"
      className="border-b-[3px] border-line py-12 md:py-16"
    >
      <div className="wrap">
        <Reveal>
          <SectionHeading
            kicker={section.kicker}
            heading={section.heading}
            sub={section.sub}
            aside={
              <div className="flex items-center gap-3 text-[var(--muted)]">
                <span className="tag tag-ar border-2">{section.aside}</span>
                <PixelIcon
                  name="nodes"
                  size={34}
                  className="text-[var(--coral)]"
                />
              </div>
            }
          />
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {section.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 70} className="h-full">
              <article className="software-project-card px-panel-soft group flex h-full flex-col overflow-hidden">
                <div
                  className="software-project-visual relative flex h-[138px] items-center justify-center border-b-[3px] border-line"
                  style={{ background: `var(--${item.accent})` }}
                >
                  <span
                    className="font-display text-[86px] font-extrabold leading-none text-[#241C33] opacity-15"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <span className="px-label absolute start-3 top-3 text-[9px] text-[#241C33]">
                    {item.caseStudy ? "WUDOOH_FILE" : item.githubUrl ? "BUILD_FILE" : "SIDE_LAB"}
                  </span>
                  <PixelIcon
                    name={item.icon as PixelIconName}
                    size={30}
                    className="absolute bottom-3 end-3 text-[#241C33]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[19px] leading-snug transition-transform duration-150 group-hover:-translate-y-0.5">
                      {item.title}
                    </h3>
                    <span className="tag tag-ar shrink-0 border-2 text-[10px]">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map(tag => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.caseStudy ? (
                    <div className="mt-auto flex flex-col gap-2 pt-5">
                      <button
                        type="button"
                        className="px-btn w-full"
                        data-variant="coral"
                        onClick={() => openCaseStudy(item)}
                      >
                        <PixelIcon name="doc" size={14} />
                        {item.caseStudyCta}
                      </button>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          className="px-btn"
                          data-size="sm"
                          href={item.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <PixelIcon name="arrow" size={12} />
                          {item.liveLabel}
                        </a>
                        <a
                          className="px-btn"
                          data-size="sm"
                          data-variant="butter"
                          href={item.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <PixelIcon name="doc" size={12} />
                          {item.githubLabel}
                        </a>
                      </div>
                    </div>
                  ) : null}
                  {!item.caseStudy && item.liveUrl ? (
                    <div className={`mt-auto grid gap-2 pt-5 ${item.githubUrl ? "grid-cols-2" : "grid-cols-1"}`}>
                      <a
                        className="px-btn w-full"
                        data-variant="teal"
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <PixelIcon name="arrow" size={13} />
                        {item.liveLabel}
                      </a>
                      {item.githubUrl ? (
                        <a
                          className="px-btn w-full"
                          data-size="sm"
                          data-variant="butter"
                          href={item.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <PixelIcon name="doc" size={12} />
                          {item.githubLabel}
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {openProject ? (
        <CaseStudyDialog
          project={openProject}
          onClose={() => {
            play("close");
            setOpenProject(null);
          }}
        />
      ) : null}
    </section>
  );
}

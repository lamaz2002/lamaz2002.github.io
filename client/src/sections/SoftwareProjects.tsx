import { PixelIcon } from "@/components/pixel/PixelIcon";
import { Reveal } from "@/components/pixel/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useSite } from "@/contexts/SiteContext";

const accents = ["coral", "teal", "lilac"] as const;

export function SoftwareProjects() {
  const { content } = useSite();
  const section = content.softwareProjects;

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
              <article className="px-panel-soft flex h-full flex-col overflow-hidden">
                <div
                  className="relative flex h-[128px] items-center justify-center border-b-[3px] border-line"
                  style={{ background: `var(--${accents[index]})` }}
                >
                  <span
                    className="font-display text-[86px] font-extrabold leading-none text-[#241C33] opacity-15"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <span className="px-label absolute start-3 top-3 text-[9px] text-[#241C33]">
                    NEW_FILE
                  </span>
                  <PixelIcon
                    name={index === 0 ? "nodes" : index === 1 ? "bolt" : "bug"}
                    size={30}
                    className="absolute bottom-3 end-3 text-[#241C33]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[19px] leading-snug">{item.title}</h3>
                    <span className="tag tag-ar shrink-0 border-2 text-[10px]">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {item.tags.map(tag => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

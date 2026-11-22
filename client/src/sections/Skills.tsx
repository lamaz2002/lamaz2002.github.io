import { PixelIcon, type PixelIconName } from "@/components/pixel/PixelIcon";
import { Reveal } from "@/components/pixel/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useSite } from "@/contexts/SiteContext";

const ICONS: Record<string, PixelIconName> = {
  analysis: "doc",
  modeling: "nodes",
  data: "database",
  ux: "cursor",
  testing: "bug",
};

const TONES = ["var(--coral)", "var(--teal)", "var(--butter)", "var(--lilac)", "var(--coral)"];

export function Skills() {
  const { content } = useSite();
  const skills = content.skills;

  return (
    <section id="skills" className="border-b-[3px] border-line py-12 md:py-16">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            kicker={skills.kicker}
            heading={skills.heading}
            sub={skills.sub}
            aside={
              <div className="flex items-center gap-3 text-[var(--muted)]">
                <span className="px-label text-[9px]">05 packs</span>
                <PixelIcon name="diamond" size={30} className="text-[var(--coral)]" />
              </div>
            }
          />
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.items.map((skill, index) => (
            <Reveal key={skill.id} delay={index * 55} className="h-full">
              <article className="flex h-full flex-col border-[3px] border-line bg-[var(--panel)] p-4 shadow-[5px_5px_0_0_var(--shadow)]">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center border-[3px] border-line text-[#241C33]"
                    style={{ background: TONES[index % TONES.length] }}
                  >
                    <PixelIcon name={ICONS[skill.icon] ?? "doc"} size={20} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[16.5px] leading-tight">{skill.name}</h3>
                    <span className="px-label text-[8px] text-[var(--muted)]">
                      pack_{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-[12.5px] leading-relaxed text-[var(--muted)]">{skill.blurb}</p>

                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {skill.items.map(item => (
                    <li key={item} className="tag tag-ar border-2 px-2 py-0.5 text-[11.5px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}

          <Reveal delay={280} className="h-full">
            <div className="flex h-full flex-col justify-center gap-2 border-[3px] border-dashed border-[var(--line)]/45 bg-[var(--paper)] p-4 text-center">
              <PixelIcon name="sparkle" size={22} className="mx-auto text-[var(--coral)]" />
              <p className="text-[12.5px] font-semibold leading-relaxed text-[var(--muted)]">
                {content.skills.items[2].items[3]}
              </p>
              <span className="px-label text-[8px] opacity-60">learning in progress</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { PixelIcon } from "@/components/pixel/PixelIcon";
import { PixelWindow } from "@/components/pixel/PixelWindow";
import { Reveal } from "@/components/pixel/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useSite } from "@/contexts/SiteContext";

export function Experience() {
  const { content } = useSite();
  const experience = content.experience;

  return (
    <section id="experience" className="border-b-[3px] border-line py-12 md:py-16">
      <div className="wrap">
        <Reveal>
          <SectionHeading kicker={experience.kicker} heading={experience.heading} sub={experience.sub} />
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-[0.34fr_0.66fr]">
          <Reveal delay={60}>
            <div className="flex h-full flex-col justify-between border-[3px] border-line bg-[var(--teal)] p-4 text-[#FFFBF0] shadow-[6px_6px_0_0_var(--shadow)]">
              <div>
                <PixelIcon name="briefcase" size={30} className="text-[#FFFBF0]" />
                <p className="mt-3 font-display text-[20px] font-extrabold leading-tight">
                  {experience.items[0].org}
                </p>
                <p className="mt-1 text-[12.5px] font-semibold opacity-90">{experience.items[0].location}</p>
              </div>
              <div className="flex flex-1 items-center justify-center py-6" aria-hidden="true">
                <PixelIcon name="briefcase" size={72} className="opacity-15" />
              </div>
              <div className="mt-4 flex items-end justify-between gap-3 border-t-2 border-dashed border-[#FFFBF0]/40 pt-3">
                <span className="font-display text-[46px] font-extrabold leading-none opacity-30">01</span>
                <span className="flex items-end gap-[3px]" aria-hidden="true">
                  {[10, 18, 6, 22, 14, 8, 20, 12, 16, 6].map((height, barIndex) => (
                    <span key={barIndex} className="w-[3px] bg-[#FFFBF0]" style={{ height }} />
                  ))}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <PixelWindow title="career.log" tone="teal">
              <div className="p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="max-w-[34ch] text-[18px] leading-snug">{experience.items[0].role}</h3>
                  <span className="tag tag-ar border-2">{experience.items[0].period}</span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {experience.items[0].bullets.map(bullet => (
                    <li key={bullet} className="flex gap-2.5">
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center border-2 border-line bg-[var(--paper)]">
                        <span className="h-1 w-1 bg-[var(--coral)]" />
                      </span>
                      <span className="text-[13.5px] leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t-2 border-dashed border-[var(--line)]/25 pt-3">
                  {experience.items[0].tags.map(tag => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </PixelWindow>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { PixelIcon } from "@/components/pixel/PixelIcon";
import { PixelWindow } from "@/components/pixel/PixelWindow";
import { Reveal } from "@/components/pixel/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useSite } from "@/contexts/SiteContext";

export function About() {
  const { content } = useSite();
  const about = content.about;

  return (
    <section id="about" className="border-b-[3px] border-line py-12 md:py-16">
      <div className="wrap">
        <Reveal>
          <SectionHeading kicker={about.kicker} heading={about.heading} sub={about.sub} />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          <Reveal delay={60} className="space-y-4">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "border-s-[6px] border-[var(--teal)] bg-[var(--panel)] px-4 py-3 text-[15.5px] font-medium leading-[1.9] shadow-[4px_4px_0_0_var(--shadow)]"
                    : "text-[15px] leading-[1.95] text-[var(--ink)]/90"
                }
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={140} className="flex flex-col gap-4">
            <PixelWindow title="player.card" tone="teal">
              <div className="px-4 py-3">
                {about.cardFields.map((field, index) => (
                  <div
                    key={field.label}
                    className={
                      index === 0
                        ? "grid grid-cols-[86px_1fr] items-baseline gap-3 py-2"
                        : "grid grid-cols-[86px_1fr] items-baseline gap-3 border-t-2 border-dashed border-[var(--line)]/25 py-2"
                    }
                  >
                    <span className="text-[11.5px] font-semibold text-[var(--muted)]">{field.label}</span>
                    <span className="text-[13.5px] font-bold leading-snug">{field.value}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t-[3px] border-line bg-[var(--butter)] px-3 py-1.5 text-[#241C33]">
                <span className="px-label text-[8px]">stats unlocked</span>
                <span className="flex items-center gap-1">
                  <PixelIcon name="star" size={10} />
                  <PixelIcon name="star" size={10} />
                  <PixelIcon name="star" size={10} />
                </span>
              </div>
            </PixelWindow>

            <blockquote className="relative border-[3px] border-line bg-[var(--lilac)] px-4 py-4 shadow-[5px_5px_0_0_var(--shadow)]">
              <span
                className="absolute -top-[14px] start-3 font-display text-[34px] font-extrabold leading-none text-[var(--ink)]"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <p className="mt-2 text-[14.5px] font-bold leading-relaxed text-[#241C33]">{about.quote}</p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

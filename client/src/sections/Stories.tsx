import { PixelIcon } from "@/components/pixel/PixelIcon";
import { PixelWindow } from "@/components/pixel/PixelWindow";
import { Reveal } from "@/components/pixel/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useSite } from "@/contexts/SiteContext";

export function Stories() {
  const { content } = useSite();
  const stories = content.stories;

  return (
    <section id="stories" className="border-b-[3px] border-line py-12 md:py-16">
      <div className="wrap">
        <Reveal>
          <SectionHeading kicker={stories.kicker} heading={stories.heading} sub={stories.intro} />
        </Reveal>

        <Reveal delay={80} className="mt-8">
          <PixelWindow
            title="quest_log.txt"
            tone="butter"
            right={<span className="px-label text-[8px] opacity-70">9 / 9</span>}
          >
            <div className="grid gap-0 md:grid-cols-2">
              {stories.items.map((story, index) => (
                <article
                  key={story.text}
                  className={
                    index === stories.items.length - 1
                      ? "story-row flex gap-3 px-4 py-3.5 md:col-span-2"
                      : "story-row flex gap-3 border-b-[2px] border-dashed border-[var(--line)]/25 px-4 py-3.5 md:odd:border-e-[2px]"
                  }
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border-[3px] border-line bg-[var(--butter)] font-display text-[12px] font-extrabold text-[#241C33]">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-[13.5px] font-semibold leading-relaxed">{story.text}</p>
                    <p className="mt-1.5 flex items-start gap-1.5 text-[12px] leading-relaxed text-[var(--muted)]">
                      <PixelIcon name="check" size={10} className="mt-1 shrink-0 text-[var(--teal)]" />
                      <span>
                        <span className="font-bold text-[var(--ink)]">{stories.acceptanceLabel}: </span>
                        {story.acceptance}
                      </span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2 bg-[var(--paper)] px-4 py-2">
              <span className="px-label text-[8px] opacity-60">finwise · agile practice</span>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-[var(--muted)]">
                <PixelIcon name="star" size={10} className="text-[var(--coral)]" />
                2026
              </span>
            </div>
          </PixelWindow>
        </Reveal>
      </div>
    </section>
  );
}

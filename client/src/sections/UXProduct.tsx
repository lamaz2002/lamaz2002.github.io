import { PixelIcon, type PixelIconName } from "@/components/pixel/PixelIcon";
import { Reveal } from "@/components/pixel/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useSite } from "@/contexts/SiteContext";

const TONES = ["var(--coral)", "var(--teal)", "var(--butter)", "var(--lilac)"];

export function UXProduct() {
  const { content } = useSite();
  const track = content.uxProduct;

  return (
    <section id="ux-product" className="border-b-[3px] border-line py-12 md:py-16">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            kicker={track.kicker}
            heading={track.heading}
            sub={track.sub}
            aside={
              <div className="flex items-center gap-3 text-[var(--muted)]">
                <span className="tag tag-ar border-2">AI_TRACK</span>
                <PixelIcon name="sparkle" size={30} className="text-[var(--coral)]" />
              </div>
            }
          />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
          <Reveal className="h-full" delay={60}>
            <article className="flex h-full flex-col border-[3px] border-line bg-[var(--panel)] p-5 shadow-[6px_6px_0_0_var(--shadow)]">
              <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-[var(--line)]/30 pb-4">
                <div>
                  <span className="px-label text-[8px] text-[var(--muted)]">CAREER_TRACK_02</span>
                  <h3 className="mt-2 text-[clamp(1.25rem,3vw,1.8rem)] leading-tight">{track.role}</h3>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center border-[3px] border-line bg-[var(--teal)] text-[#241C33]">
                  <PixelIcon name="cursor" size={24} />
                </span>
              </div>
              <p className="mt-4 text-[15px] font-medium leading-[1.9]">{track.positioning}</p>
              <div className="mt-auto border-s-[5px] border-[var(--coral)] bg-[var(--paper)] px-3 py-3 text-[13.5px] font-semibold leading-relaxed">
                {track.note}
              </div>
              <a className="px-btn mt-4 w-full" data-variant="coral" href={track.ctaHref}>
                <PixelIcon name="arrow" size={13} />
                {track.cta}
              </a>
            </article>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {track.focus.map((focus, index) => (
              <Reveal key={focus.title} delay={100 + index * 55} className="h-full">
                <article className="flex h-full flex-col border-[3px] border-line bg-[var(--panel)] p-4 shadow-[4px_4px_0_0_var(--shadow)]">
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center border-[3px] border-line text-[#241C33]"
                      style={{ background: TONES[index % TONES.length] }}
                    >
                      <PixelIcon name={focus.icon as PixelIconName} size={18} />
                    </span>
                    <h3 className="text-[16px] leading-tight">{focus.title}</h3>
                  </div>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-[var(--muted)]">{focus.description}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-3">
                    {focus.items.map(item => (
                      <li key={item} className="tag tag-ar border-2 px-2 py-0.5 text-[11px]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={250}>
          <div className="mt-8 flex items-center gap-3">
            <span className="h-3 w-3 border-2 border-line bg-[var(--butter)]" aria-hidden="true" />
            <h3 className="font-display text-[18px] font-extrabold">{track.evidenceTitle}</h3>
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {track.evidence.map((item, index) => (
            <Reveal key={item.title} delay={280 + index * 55} className="h-full">
              <article className="flex h-full flex-col border-[3px] border-line bg-[var(--paper)] p-4 shadow-[4px_4px_0_0_var(--shadow)]">
                <span className="px-label text-[8px] text-[var(--muted)]">EVIDENCE_0{index + 1}</span>
                <h4 className="mt-2 text-[17px] leading-tight">{item.title}</h4>
                <p className="mt-1 text-[11.5px] font-semibold text-[var(--muted)]">{item.meta}</p>
                <p className="mt-3 text-[13px] leading-relaxed">{item.description}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {item.tags.map(tag => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

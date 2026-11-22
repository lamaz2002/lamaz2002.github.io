import { PixelIcon } from "@/components/pixel/PixelIcon";
import { PixelWindow } from "@/components/pixel/PixelWindow";
import { Reveal } from "@/components/pixel/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useSite } from "@/contexts/SiteContext";

export function Education() {
  const { content } = useSite();
  const education = content.education;

  return (
    <section id="education" className="border-b-[3px] border-line py-12 md:py-16">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            kicker={education.kicker}
            heading={education.heading}
            aside={
              <div className="flex items-center gap-3 text-[var(--muted)]">
                <span className="px-label text-[9px]">07 certs</span>
                <PixelIcon name="star" size={28} className="text-[var(--butter)]" />
              </div>
            }
          />
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal delay={60}>
            <PixelWindow title="degree.png" tone="lilac" className="h-full">
              <div className="flex h-full flex-col p-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center border-[3px] border-line bg-[var(--lilac)] text-[#241C33]">
                    <PixelIcon name="cap" size={22} />
                  </span>
                  <div>
                    <h3 className="text-[19px] leading-snug">{education.degree.title}</h3>
                    <p className="mt-1 text-[13px] font-semibold text-[var(--muted)]">{education.degree.school}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="tag tag-ar border-2 px-2 py-0.5">
                    <span dir="ltr">{education.degree.years}</span>
                  </span>
                  <span className="tag tag-ar border-2 bg-[var(--butter)] px-2 py-0.5 text-[#241C33]">
                    {education.degree.gpaLabel}: <span dir="ltr">{education.degree.gpa}</span>
                  </span>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[var(--muted)]">
                    <span>{education.degree.gpaLabel}</span>
                    <span dir="ltr">{education.degree.gpa}</span>
                  </div>
                  <div
                    className="mt-1.5 flex gap-1"
                    role="img"
                    aria-label={`${education.degree.gpaLabel} ${education.degree.gpa}`}
                  >
                    {Array.from({ length: 10 }).map((_, segment) => (
                      <span
                        key={segment}
                        className="h-3.5 flex-1 border-2 border-line"
                        style={{ background: segment < 7 ? "var(--teal)" : "var(--paper)" }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between gap-2 border-t-2 border-dashed border-[var(--line)]/25 pt-3">
                    <span className="px-label text-[8px] opacity-60">education unlocked</span>
                    <PixelIcon name="star" size={14} className="text-[var(--butter)]" />
                  </div>
                </div>
              </div>
            </PixelWindow>
          </Reveal>

          <Reveal delay={130}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[17px]">{education.certsTitle}</h3>
              <span className="tag tag-ar border-2 bg-[var(--teal)] px-2 py-0.5 text-[#FFFBF0]">
                {education.certsCount}
              </span>
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {education.certs.map(cert => (
                <div
                  key={cert.name}
                  className="cert-card flex items-start justify-between gap-2 border-[3px] border-line bg-[var(--panel)] px-3 py-2.5 shadow-[3px_3px_0_0_var(--shadow)]"
                >
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-bold leading-snug">{cert.name}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[var(--muted)]">{cert.issuer}</p>
                  </div>
                  <span className="px-label shrink-0 border-2 border-line bg-[var(--butter)] px-1 py-0.5 text-[8px] text-[#241C33]">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

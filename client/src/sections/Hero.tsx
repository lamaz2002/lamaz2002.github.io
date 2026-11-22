import { CharacterStage } from "@/components/CharacterStage";
import { PixelIcon } from "@/components/pixel/PixelIcon";
import { useSite } from "@/contexts/SiteContext";

function Ticker() {
  const { content, lang } = useSite();
  const words = [
    ...content.skills.items.map(item => item.name),
    lang === "ar" ? content.hero.roleAr : content.hero.roleEn,
    content.hero.status,
  ];
  const strip = [...words, ...words, ...words, ...words];

  return (
    <div
      className="ticker overflow-hidden border-y-[3px] border-line bg-[#241C33] py-2 text-[#FFFBF0]"
      aria-hidden="true"
    >
      <div className="ticker-track items-center gap-6">
        {strip.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center gap-6">
            <span
              className={
                lang === "ar"
                  ? "whitespace-nowrap font-display text-[13px] font-bold"
                  : "px-label whitespace-nowrap text-[9px]"
              }
            >
              {word}
            </span>
            <PixelIcon name="star" size={9} className="text-[#F7C948]" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const { content, play, lang } = useSite();
  const hero = content.hero;

  return (
    <section id="home" className="relative border-b-[3px] border-line">
      <div className="wrap grid gap-7 py-9 md:py-12 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-x-10 lg:gap-y-6">
        <div className="lg:col-start-1 lg:row-start-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tag tag-ar border-[3px] bg-[var(--butter)] text-[#241C33]">
              {hero.eyebrow}
            </span>
            <span className="flex items-center gap-2 border-[3px] border-line bg-[var(--panel)] px-2.5 py-1">
              <span
                className="status-led h-2.5 w-2.5 bg-[#2E9E8F]"
                aria-hidden="true"
              />
              <span className="text-[12px] font-bold leading-tight">
                {hero.status}
              </span>
            </span>
          </div>

          <h1 className="hero-name mt-4 text-[clamp(2.45rem,7.4vw,4.4rem)]">
            {hero.name}
          </h1>

          <p className="mt-4 flex flex-wrap items-baseline gap-x-2 font-display text-[clamp(1.05rem,2.6vw,1.4rem)] font-bold">
            <span>{lang === "ar" ? hero.roleAr : hero.roleEn}</span>
            <span className="text-[var(--muted)]" aria-hidden="true">
              ·
            </span>
            {lang === "ar" ? (
              <span className="px-label text-[10px] text-[var(--muted)]">
                {hero.roleEn}
              </span>
            ) : (
              <span className="text-[15px] font-bold text-[var(--muted)]">
                {hero.roleAr}
              </span>
            )}
          </p>

          <p className="mt-5 max-w-[50ch] text-[17.5px] font-semibold leading-relaxed">
            {hero.lead}
          </p>
          <p className="mt-2.5 max-w-[54ch] text-[14.5px] leading-relaxed text-[var(--muted)]">
            {hero.sub}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="px-btn"
              data-variant="coral"
              href="#projects"
              onClick={() => play("open")}
            >
              {hero.ctaProjects}
              <PixelIcon name="arrow" size={13} />
            </a>
            <a className="px-btn" href="#contact" onClick={() => play("blip")}>
              {hero.ctaContact}
              <PixelIcon name="mail" size={14} />
            </a>
          </div>
        </div>

        <div className="relative order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <CharacterStage />
        </div>

        <dl className="order-3 mt-1 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-start-1 lg:row-start-2 lg:mt-0">
          {hero.stats.map(stat => (
            <div
              key={stat.label}
              className="border-[3px] border-line bg-[var(--panel)] px-2.5 py-2 shadow-[3px_3px_0_0_var(--shadow)]"
            >
              <dt className="text-[10.5px] font-semibold leading-tight text-[var(--muted)]">
                {stat.label}
              </dt>
              <dd className="mt-0.5 font-display text-[20px] font-extrabold leading-none">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Ticker />
    </section>
  );
}

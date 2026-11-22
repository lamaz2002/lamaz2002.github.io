import { useEffect, useState } from "react";
import { PixelIcon } from "@/components/pixel/PixelIcon";
import { useSite } from "@/contexts/SiteContext";
import { cn } from "@/lib/utils";

function LogoMark() {
  return (
    <span className="flex h-9 w-9 items-center justify-center border-[3px] border-line bg-[#241C33] shadow-[3px_3px_0_0_var(--shadow)]">
      <svg width="18" height="18" viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="1" y="1" width="2" height="6" fill="#F7C948" />
        <rect x="1" y="5" width="5" height="2" fill="#F7C948" />
        <rect x="6" y="1" width="1" height="1" fill="#5FD6C4" />
        <rect x="6" y="3" width="1" height="1" fill="#E4572E" />
      </svg>
    </span>
  );
}

export function SiteHeader() {
  const { content, lang, toggleLang, theme, toggleTheme, sound, toggleSound, play } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = content.nav.map(item => item.id);
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.6] },
    );
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [content.nav]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  const navClick = () => {
    setMenuOpen(false);
    play("blip");
  };

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-line bg-[var(--paper)]">
      <div className="wrap flex h-[68px] items-center gap-3">
        <a href="#home" className="flex items-center gap-2.5 no-underline" onClick={navClick}>
          <LogoMark />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[17px] font-extrabold leading-tight text-[var(--ink)]">
              {content.hero.name}
            </span>
            <span className="px-label mt-1 text-[8px] text-[var(--muted)]">lama.exe</span>
          </span>
        </a>

        <nav className="mx-auto hidden items-center gap-0.5 lg:flex" aria-label="Sections">
          {content.nav.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              data-active={active === item.id}
              onClick={navClick}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1.5 lg:ms-0">
          <button
            type="button"
            onClick={toggleLang}
            className="px-btn px-2.5 py-1.5 text-[12px]"
            data-size="sm"
            aria-label={content.ui.langToggle}
            title={content.ui.langToggle}
          >
            <span className={cn("px-label text-[9px]", lang === "ar" && "font-sans")}>
              {lang === "ar" ? "EN" : "ع"}
            </span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="px-btn"
            data-size="icon"
            aria-label={theme === "light" ? content.ui.themeNight : content.ui.themeDay}
            title={theme === "light" ? content.ui.themeNight : content.ui.themeDay}
          >
            <PixelIcon name={theme === "light" ? "moon" : "sun"} size={16} />
          </button>
          <button
            type="button"
            onClick={toggleSound}
            className="px-btn hidden sm:inline-flex"
            data-size="icon"
            data-variant={sound ? "butter" : "default"}
            aria-pressed={sound}
            aria-label={sound ? content.ui.soundOff : content.ui.soundOn}
            title={sound ? content.ui.soundOff : content.ui.soundOn}
          >
            <PixelIcon name="volume" size={16} />
          </button>
          <button
            type="button"
            className="px-btn lg:hidden"
            data-size="icon"
            aria-label={content.ui.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen(prev => !prev)}
          >
            <PixelIcon name={menuOpen ? "close" : "folder"} size={16} />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t-[3px] border-line bg-[var(--panel)] lg:hidden"
        >
          <nav className="wrap grid grid-cols-2 gap-2 py-4" aria-label="Sections">
            {content.nav.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "nav-link text-center",
                  index === content.nav.length - 1 && content.nav.length % 2 === 1 && "col-span-2",
                )}
                data-active={active === item.id}
                onClick={navClick}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="wrap pb-4">
            <button
              type="button"
              onClick={toggleSound}
              className="px-btn w-full"
              data-size="sm"
              data-variant={sound ? "butter" : "default"}
              aria-pressed={sound}
            >
              <PixelIcon name="volume" size={14} />
              {sound ? content.ui.soundOff : content.ui.soundOn}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

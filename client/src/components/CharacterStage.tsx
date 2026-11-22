import { useState } from "react";
import { PixelIcon } from "@/components/pixel/PixelIcon";
import { PixelSprite } from "@/components/pixel/PixelSprite";
import { PixelWindow } from "@/components/pixel/PixelWindow";
import { useSite } from "@/contexts/SiteContext";
import { cn } from "@/lib/utils";

function PixelPlant() {
  return (
    <svg width="34" height="44" viewBox="0 0 17 22" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="6" y="2" width="5" height="10" fill="#2E9E8F" />
      <rect x="3" y="4" width="4" height="4" fill="#2E9E8F" />
      <rect x="10" y="6" width="4" height="4" fill="#2E9E8F" />
      <rect x="5" y="1" width="7" height="2" fill="#5FD6C4" />
      <rect x="2" y="12" width="13" height="2" fill="#241C33" />
      <rect x="3" y="14" width="11" height="7" fill="#E4572E" />
      <rect x="3" y="14" width="11" height="2" fill="#F08A72" />
      <rect x="3" y="20" width="11" height="2" fill="#241C33" />
    </svg>
  );
}

export function CharacterStage({ className }: { className?: string }) {
  const { content, character, setCharacter, play, lang } = useSite();
  const [speechIndex, setSpeechIndex] = useState<number | null>(0);
  const lines = content.hero.speech;

  const advanceSpeech = () => {
    setSpeechIndex(prev => (prev === null ? 0 : (prev + 1) % lines.length));
    play("blip");
  };

  const label =
    lang === "ar" ? "شخصية بكسل تمثل لمى زمزمي" : "A pixel character representing Lama Zamzami";

  return (
    <PixelWindow
      title="lama.sprite"
      tone="lilac"
      className={cn("w-full", className)}
      right={<span className="px-label hidden opacity-70 sm:inline">40 × 44</span>}
    >
      <div className="stage relative">
        <span className="float-a pointer-events-none absolute start-[8%] top-[16%] text-[var(--butter)]">
          <PixelIcon name="star" size={20} />
        </span>
        <span className="float-b pointer-events-none absolute end-[10%] top-[10%] text-[var(--teal)]">
          <PixelIcon name="sparkle" size={16} />
        </span>
        <span className="float-c pointer-events-none absolute end-[18%] top-[42%] text-[var(--coral)]">
          <PixelIcon name="heart" size={12} />
        </span>
        <span className="float-c pointer-events-none absolute start-[14%] top-[46%] text-[var(--lilac)]">
          <PixelIcon name="diamond" size={12} />
        </span>

        <div className="relative z-20 mx-auto flex min-h-[92px] w-full max-w-[330px] flex-col justify-end px-4 pt-4">
          {speechIndex !== null ? (
            <div className="relative mb-3" role="status" aria-live="polite">
              <div
                className="border-[3px] border-line bg-[var(--panel)] px-3.5 py-2.5 text-[13px] font-medium leading-relaxed shadow-[4px_4px_0_0_var(--shadow)]"
                style={{ minHeight: 56 }}
              >
                {lines[speechIndex]}
              </div>
              <svg
                width="18"
                height="11"
                viewBox="0 0 18 11"
                className="absolute -bottom-[10px]"
                aria-hidden="true"
                shapeRendering="crispEdges"
                style={{ insetInlineStart: "44%" }}
              >
                <path
                  d="M1 1h16v3h-3v3h-3v3H6V7H3V4H1z"
                  fill="var(--panel)"
                  stroke="var(--line)"
                  strokeWidth="2"
                />
                <rect x="2" y="0" width="14" height="3" fill="var(--panel)" />
              </svg>
            </div>
          ) : null}
        </div>

        <div className="relative z-10 mx-auto -mt-1 w-[58%] max-w-[228px]">
          <button
            type="button"
            onClick={advanceSpeech}
            className="block w-full focus-visible:outline-offset-8"
            aria-label={lang === "ar" ? "اضغط على الشخصية لتسمع جملة" : "Tap the character for a line"}
          >
            <PixelSprite style={character} label={label} className="character-bob" />
          </button>
        </div>

        {/* laptop sitting on the desk, in front of the character */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[22px] z-20 mx-auto w-[54%] max-w-[186px]">
          <div className="border-[3px] border-line bg-[#16242B] p-1.5 shadow-[3px_3px_0_0_var(--shadow)]">
            <div className="flex flex-col gap-1">
              <span className="h-[3px] w-[62%] bg-[#5FD6C4]" />
              <span className="h-[3px] w-[40%] bg-[#F7C948]" />
              <span className="h-[3px] w-[78%] bg-[#B9A7F0]" />
              <span className="h-[3px] w-[30%] bg-[#FFFBF0] opacity-80" />
            </div>
          </div>
          <div className="mx-auto h-[7px] w-[112%] border-[3px] border-line bg-[#8FA3AD]" />
        </div>

        {/* desk */}
        <div className="relative z-10 mt-0 h-[22px] border-t-[3px] border-line bg-[#C98B5E]">
          <div className="h-[4px] w-full bg-[#E7B48C]" />
        </div>

        {/* desk props */}
        <div className="pointer-events-none absolute bottom-[24px] start-3 z-20">
          <PixelPlant />
        </div>
        <div className="pointer-events-none absolute bottom-[24px] end-4 z-20">
          <svg width="26" height="30" viewBox="0 0 13 15" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="1" y="4" width="8" height="9" fill="#FFFBF0" stroke="#241C33" strokeWidth="1" />
            <rect x="1" y="4" width="8" height="2" fill="#E4572E" />
            <rect x="9" y="6" width="3" height="4" fill="#FFFBF0" stroke="#241C33" strokeWidth="1" />
            <rect x="2" y="1" width="2" height="2" fill="#B9A7F0" className="steam" />
            <rect x="5" y="1" width="2" height="2" fill="#B9A7F0" className="steam" />
          </svg>
        </div>

      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t-[3px] border-line bg-[var(--panel)] px-3 py-2.5">
        <span className="text-[12.5px] font-semibold leading-tight">{content.hero.characterCaption}</span>
        <span className="hidden text-[11px] text-[var(--muted)] sm:inline">· {content.hero.tapHint}</span>
        <div className="ms-auto flex items-center gap-1.5" role="group" aria-label={content.hero.customize}>
          {(
            [
              { key: "scarf", color: "#E4572E", label: content.hero.styleScarf },
              { key: "hair", color: "#3B2B4A", label: content.hero.styleHair },
            ] as const
          ).map(option => {
            const active = character === option.key;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setCharacter(option.key)}
                aria-pressed={active}
                aria-label={option.label}
                title={option.label}
                className={cn(
                  "relative h-7 w-7 border-[3px] border-line",
                  active ? "shadow-[2px_2px_0_0_var(--shadow)]" : "opacity-70 hover:opacity-100",
                )}
                style={{ background: option.color }}
              >
                {active ? (
                  <PixelIcon
                    name="check"
                    size={12}
                    className="absolute inset-0 m-auto text-[#FFFBF0]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </PixelWindow>
  );
}

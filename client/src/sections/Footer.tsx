import { PixelIcon } from "@/components/pixel/PixelIcon";
import { useSite } from "@/contexts/SiteContext";

export function Footer() {
  const { content } = useSite();
  const footer = content.footer;

  return (
    <footer className="border-t-[3px] border-line bg-[#241C33] py-6 text-[#FFFBF0]">
      <div className="wrap flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="flex items-center gap-2 text-[12.5px] font-semibold">
          <PixelIcon name="heart" size={14} className="text-[#E4572E]" />
          {footer.line}
        </p>

        <p className="px-label text-center text-[8px] leading-relaxed opacity-70">
          {footer.builtWith} · {footer.rights}
        </p>

        <a
          href="#home"
          className="flex items-center gap-2 border-2 border-[#FFFBF0] px-2.5 py-1 text-[11.5px] font-bold text-[#FFFBF0] no-underline transition-colors hover:bg-[#FFFBF0] hover:text-[#241C33]"
        >
          <PixelIcon name="arrowUp" size={11} />
          {content.ui.backToTop}
        </a>
      </div>
    </footer>
  );
}

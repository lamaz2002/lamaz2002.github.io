import { useState } from "react";
import { PixelIcon } from "@/components/pixel/PixelIcon";
import { Reveal } from "@/components/pixel/Reveal";
import { useSite } from "@/contexts/SiteContext";

export function Contact() {
  const { content, play } = useSite();
  const contact = content.contact;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      play("blip");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section id="contact" className="py-12 md:py-16">
      <div className="wrap">
        <Reveal>
          <div className="px-window">
            <div className="px-titlebar" style={{ background: "var(--teal)" }}>
              <div className="flex items-center gap-2.5">
                <span className="px-dots" aria-hidden="true">
                  <span className="px-dot" style={{ background: "#FFFBF0" }} />
                  <span className="px-dot" style={{ background: "#F7C948" }} />
                  <span className="px-dot" style={{ background: "#E4572E" }} />
                </span>
                <span className="px-label text-[#FFFBF0]">contact.exe</span>
              </div>
              <span className="flex items-center gap-2 px-1">
                <span className="status-led h-2 w-2 bg-[#F7C948]" aria-hidden="true" />
                <span className="text-[11px] font-bold text-[#FFFBF0]">{contact.availability}</span>
              </span>
            </div>

            <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[1.08fr_0.92fr] md:gap-8">
              <div>
                <span className="tag tag-ar border-2 bg-[var(--lilac)] px-2 py-0.5 text-[#241C33]">
                  {contact.kicker}
                </span>
                <h2 className="mt-3 text-[clamp(1.6rem,4.6vw,2.4rem)] leading-tight">{contact.heading}</h2>
                <p className="mt-3 max-w-[48ch] text-[14.5px] leading-relaxed text-[var(--muted)]">{contact.lead}</p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a className="px-btn" data-variant="coral" href={`mailto:${contact.email}`} onClick={() => play("open")}>
                    <PixelIcon name="mail" size={14} />
                    {contact.ctaEmail}
                  </a>
                  <a
                    className="px-btn"
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={() => play("open")}
                  >
                    <PixelIcon name="arrow" size={13} />
                    {contact.ctaLinkedin}
                  </a>
                </div>

                <p className="mt-4 max-w-[46ch] text-[12px] leading-relaxed text-[var(--muted)]">{contact.note}</p>
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="border-[3px] border-line bg-[var(--paper)] p-3 shadow-[4px_4px_0_0_var(--shadow)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[var(--muted)]">{contact.emailLabel}</span>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="flex items-center gap-1 border-2 border-line bg-[var(--panel)] px-1.5 py-0.5 text-[10.5px] font-bold transition-colors hover:bg-[var(--butter)] hover:text-[#241C33]"
                      aria-label={content.ui.copyEmail}
                    >
                      <PixelIcon name={copied ? "check" : "doc"} size={10} />
                      {copied ? content.ui.copied : content.ui.copyEmail}
                    </button>
                  </div>
                  <p className="mt-1.5 break-all font-display text-[15px] font-bold leading-snug">{contact.email}</p>
                </div>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="block border-[3px] border-line bg-[var(--paper)] p-3 shadow-[4px_4px_0_0_var(--shadow)] transition-transform hover:-translate-y-0.5"
                  onClick={() => play("blip")}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[var(--muted)]">{contact.linkedinLabel}</span>
                    <PixelIcon name="arrow" size={12} className="text-[var(--coral)]" />
                  </div>
                  <p className="mt-1 break-all font-display text-[13.5px] font-bold leading-snug">
                    {contact.linkedinText}
                  </p>
                </a>

                <div className="flex items-center gap-2 border-[3px] border-line bg-[var(--panel)] px-3 py-2">
                  <PixelIcon name="pin" size={13} className="text-[var(--coral)]" />
                  <span className="text-[12px] font-semibold">{content.about.cardFields[2].value}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t-[3px] border-line bg-[var(--paper)] px-5 py-2.5">
              <span className="px-label text-[8px] text-[var(--muted)]">player ready · 1 up</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                <PixelIcon name="heart" size={11} className="text-[var(--coral)]" />
                <PixelIcon name="heart" size={11} className="text-[var(--coral)]" />
                <PixelIcon name="heart" size={11} className="text-[var(--coral)]" />
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

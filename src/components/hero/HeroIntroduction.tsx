import { ArrowDownToLine } from "lucide-react";
import { personal } from "@/config/personal";
import { MagneticButton } from "@/components/motion/MagneticButton";

/** Content is server-rendered and remains visible if the background motion fails. */
export function HeroIntroduction() {
  const { availability, description, role, name, resumePdfUrl } = personal;

  return (
    <div className="max-w-[42rem]">
      {availability.enabled && (
        <p
          data-entrance="badge"
          className="flex items-center gap-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-soft"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          {availability.text}
        </p>
      )}

      <h1 className="mt-4 text-[clamp(2.8rem,6.2vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.055em] text-ink text-shadow-hero">
        <span className="mask-line">
          <span className="mask-inner" data-entrance="headline-line">{name}</span>
        </span>
      </h1>
      <p className="mt-3 max-w-[38rem] font-serif text-[clamp(1.35rem,2.6vw,2rem)] italic leading-[1.15] text-flame text-shadow-hero">
        {role}
      </p>

      <p
        data-entrance="description"
        className="mt-4 max-w-[35rem] text-[0.9375rem] leading-[1.72] text-ink-soft sm:text-base"
      >
        {description}
      </p>

      <div
        data-entrance="cta"
        className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3"
      >
        <MagneticButton>
          <a
            href="#work"
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 py-3 text-[0.9375rem] font-semibold shadow-[0_14px_34px_-12px_rgba(255,161,92,0.6)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame"
            style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}
          >
            <svg viewBox="0 0 12 12" className="h-[0.65rem] w-[0.65rem]" aria-hidden="true">
              <path d="M2.6 1.5v9L10 6 2.6 1.5Z" fill="currentColor" />
            </svg>
            Explore My Work
          </a>
        </MagneticButton>
        <a
          href={resumePdfUrl}
          download="Vinit_Kumar_Resume.pdf"
          className="inline-flex min-h-12 items-center gap-2 rounded-full border px-5 py-3 text-[0.875rem] font-semibold text-ink transition-colors hover:border-flame hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame"
          style={{ borderColor: "color-mix(in srgb, var(--text-primary) 40%, transparent)" }}
        >
          <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
          Download résumé (PDF)
        </a>
      </div>
    </div>
  );
}

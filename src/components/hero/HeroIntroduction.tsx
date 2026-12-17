import { personal } from "@/config/personal";
import { MagneticButton } from "@/components/motion/MagneticButton";

/**
 * Hero introduction — availability badge, mixed-style editorial headline,
 * supporting description and the two calls to action.
 *
 * Headline lines are wrapped in mask elements so the entrance stage can
 * reveal them line by line; CSS defaults keep them fully visible if motion
 * never initialises.
 */
export function HeroIntroduction() {
  const { headline, availability, description } = personal;

  return (
    <div className="max-w-[42rem]">
      {availability.enabled && (
        <p
          data-entrance="badge"
          className="flex items-center gap-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-ink-soft"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          {availability.text}
        </p>
      )}

      <h1 className="mt-[1.05rem] text-[clamp(2.32rem,3.9vw,3.62rem)] font-bold leading-[1.055] tracking-[-0.024em] text-ink text-shadow-hero">
        <span className="mask-line">
          <span className="mask-inner" data-entrance="headline-line">
            {headline.intro}
          </span>
        </span>
        <span className="mask-line">
          <span className="mask-inner" data-entrance="headline-line">
            {headline.emphasisA}
            <span className="grad-flame font-serif text-[1.09em] font-normal italic tracking-[-0.004em]">
              {headline.emphasisAItalic}
            </span>
          </span>
        </span>
        <span className="mask-line">
          <span className="mask-inner" data-entrance="headline-line">
            {headline.emphasisB}
            <span className="grad-lavender font-serif text-[1.09em] font-normal italic tracking-[-0.004em]">
              {headline.emphasisBItalic}
            </span>
          </span>
        </span>
      </h1>

      <div
        data-entrance="description"
        className="mt-[1.35rem] max-w-[24rem] text-[0.9375rem] leading-[1.72] text-ink-soft xl:max-w-[28rem] 2xl:max-w-[30.75rem]"
      >
        {description}
      </div>

      <div
        data-entrance="cta"
        className="pointer-events-auto mt-[2.05rem] flex flex-wrap items-center gap-3.5"
      >
        <MagneticButton>
          <a
            href="#work"
            className="inline-flex items-center gap-2.5 rounded-full px-[1.65rem] py-[0.88rem] text-[0.9375rem] font-semibold shadow-[0_14px_34px_-12px_rgba(255,161,92,0.6)] transition-transform duration-300 hover:-translate-y-0.5"
            style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}
          >
            <svg viewBox="0 0 12 12" className="h-[0.65rem] w-[0.65rem]" aria-hidden="true">
              <path d="M2.6 1.5v9L10 6 2.6 1.5Z" fill="currentColor" />
            </svg>
            Explore My Work
          </a>
        </MagneticButton>
        <a
          href="/Vinit_Kumar_Resume.pdf"
          download="Vinit_Kumar_Resume.pdf"
          className="inline-flex min-h-11 items-center rounded-full border px-[1.2rem] py-3 text-[0.875rem] font-semibold text-ink-soft transition-colors hover:border-flame hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame"
          style={{ borderColor: "color-mix(in srgb, var(--text-primary) 26%, transparent)" }}
        >
          Download résumé (PDF)
        </a>
        <a
          href="/about"
          className="inline-flex min-h-11 items-center rounded-full px-3 py-3 text-[0.875rem] font-semibold text-ink-soft underline decoration-ink-muted/50 underline-offset-4 transition-colors hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame"
        >
          About Me
        </a>
      </div>
    </div>
  );
}

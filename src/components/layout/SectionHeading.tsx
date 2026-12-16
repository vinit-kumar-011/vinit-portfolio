import type { ReactNode } from "react";
import { MaskLine, SectionReveal } from "@/components/motion/SectionReveal";

/**
 * Shared editorial section heading: numbered eyebrow, masked headline lines
 * and supporting copy with consistent typographic rhythm.
 */
export function SectionHeading({
  eyebrow,
  lines,
  supporting,
  align = "left",
}: {
  eyebrow: string;
  /** One entry per visual headline line; wrap emphasised words in JSX. */
  lines: ReactNode[];
  supporting?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-[46rem] text-center" : "max-w-[46rem]"}>
      <SectionReveal>
        <p className="eyebrow">{eyebrow}</p>
      </SectionReveal>
      <h2 className="mt-4 text-[clamp(2.55rem,5.2vw,4.15rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
        {lines.map((line, i) => (
          <MaskLine key={i} delay={i * 0.09}>
            {line}
          </MaskLine>
        ))}
      </h2>
      {supporting && (
        <SectionReveal delay={0.18}>
          <p
            className={`mt-5 text-[clamp(1rem,1.35vw,1.125rem)] leading-relaxed text-ink-soft ${
              align === "center" ? "mx-auto" : ""
            } max-w-[38rem]`}
          >
            {supporting}
          </p>
        </SectionReveal>
      )}
    </div>
  );
}

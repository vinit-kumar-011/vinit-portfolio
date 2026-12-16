"use client";

import { experiments, labCategories } from "@/data/experiments";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";

/**
 * Section 05 — Engineering Lab. Establishes the experimental area of the
 * portfolio. Only verified public experiments render as cards; until they
 * exist the section honestly states that experiments are being prepared.
 * Private projects never appear here.
 */
export function EngineeringLab() {
  return (
    <div>
      <SectionHeading
        eyebrow="05 / ENGINEERING LAB"
        lines={[<>Where curiosity becomes <em className="font-serif font-normal italic text-flame">code.</em></>]}
        supporting="Small experiments in algorithms, interface motion, machine learning and system design — the playground where curiosity turns into working code."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:mt-14">
        {labCategories.map((category, index) => (
          <SectionReveal key={category.id} delay={index * 0.05}>
            <article className="editorial-card h-full p-6">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-ink-muted">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-[1.02rem] font-semibold tracking-tight text-ink">{category.label}</h3>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-soft">{category.description}</p>
            </article>
          </SectionReveal>
        ))}
      </div>

      {/* Honest status — no fake cards, no nonfunctional launch buttons */}
      <SectionReveal delay={0.1}>
        <div
          className="mt-10 rounded-[18px] border border-dashed px-7 py-9 text-center"
          style={{ borderColor: "var(--editorial-border)" }}
        >
          <p className="font-serif text-[clamp(1.25rem,2.2vw,1.65rem)] italic text-ink">
            {experiments.length === 0
              ? "Experiments are being prepared."
              : "New experiments are being added."}
          </p>
          <p className="mx-auto mt-2.5 max-w-[34rem] text-[0.875rem] leading-relaxed text-ink-muted">
            Verified public experiments will appear here as they are published — algorithm visualizations,
            interface studies and small developer tools with real, working demos.
          </p>
        </div>
      </SectionReveal>
    </div>
  );
}

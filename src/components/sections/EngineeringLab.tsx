import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experiments, labCategories } from "@/data/experiments";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";

/**
 * Section 05 — Engineering Lab. Introduces the experimental area and links to
 * the dedicated /lab route, where every listed experiment is live and working.
 * Private or unverified projects never appear here.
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

      {/* Live experiments — every card is a real, working interactive on /lab. */}
      <div className="mt-12">
        <SectionReveal>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">
            Live in the Lab
          </p>
        </SectionReveal>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {experiments.map((experiment, index) => (
            <SectionReveal key={experiment.id} delay={index * 0.05}>
              <Link
                href={experiment.link}
                className="editorial-card-strong group flex h-full flex-col p-6 transition-colors hover:border-flame"
              >
                <h3 className="text-[1.02rem] font-semibold tracking-tight text-ink transition-colors group-hover:text-flame">
                  {experiment.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-ink-soft">
                  {experiment.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-flame">
                  Open experiment
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Honest status — new experiments are prepared and published on /lab */}
      <SectionReveal delay={0.1}>
        <div
          className="mt-10 rounded-[18px] border border-dashed px-7 py-9 text-center"
          style={{ borderColor: "var(--editorial-border)" }}
        >
          <p className="font-serif text-[clamp(1.25rem,2.2vw,1.65rem)] italic text-ink">
            Experiments are being prepared.
          </p>
          <p className="mx-auto mt-2.5 max-w-[34rem] text-[0.875rem] leading-relaxed text-ink-muted">
            The three above are live on the Lab route now; new experiments are prepared, verified and
            published there as they are finished — algorithm visualizations, interface studies and
            small developer tools with real, working demos.
          </p>
          <Link
            href="/lab"
            className="mt-6 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[0.875rem] font-semibold text-ink transition-colors hover:border-flame hover:text-flame"
            style={{ borderColor: "color-mix(in srgb, var(--text-primary) 26%, transparent)" }}
          >
            Open the Engineering Lab
            <ArrowUpRight className="h-3.5 w-3.5 text-flame" aria-hidden="true" />
          </Link>
        </div>
      </SectionReveal>
    </div>
  );
}

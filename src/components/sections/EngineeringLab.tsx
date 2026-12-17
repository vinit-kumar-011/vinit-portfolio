import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experiments } from "@/data/experiments";
import { ExperimentPreview } from "@/components/lab/ExperimentPreview";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";

/** Feature the working experiments available on the dedicated Lab route. */
export function EngineeringLab() {
  return (
    <div>
      <SectionHeading
        eyebrow="03 / ENGINEERING LAB"
        lines={[<>Where curiosity becomes <em className="font-serif font-normal italic text-flame">code.</em></>]}
        supporting="Working studies in algorithms, interface motion, machine learning and developer tools — each one built to make an engineering idea tangible."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {experiments.map((experiment, index) => (
          <SectionReveal key={experiment.id} delay={index * 0.05}>
            <Link
              href={experiment.link}
              className="editorial-card-strong group flex h-full flex-col p-5 transition-colors hover:border-flame focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame"
            >
              <ExperimentPreview experimentId={experiment.id} />
              <h3 className="mt-4 text-[1rem] font-semibold tracking-tight text-ink transition-colors group-hover:text-flame">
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
      <div className="mt-6 text-center">
        <Link href="/lab" className="inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-flame hover:text-flame" style={{ borderColor: "color-mix(in srgb, var(--text-primary) 26%, transparent)" }}>
          Explore all Lab experiments <ArrowUpRight className="h-3.5 w-3.5 text-flame" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { experiments, labCategories } from "@/data/experiments";
import { AlgorithmVisualizer } from "@/components/lab/AlgorithmVisualizer";
import { KnnPlayground } from "@/components/lab/KnnPlayground";
import { DevTerminal } from "@/components/lab/DevTerminal";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { siteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "The Engineering Lab: working interactive experiments in algorithms, k-nearest-neighbours and a read-only developer terminal.",
  ...(siteUrl ? { alternates: { canonical: "/lab" } } : {}),
  openGraph: {
    title: "Lab · Vinit Kumar",
    description:
      "Interactive sorting visualizer, a k-nearest-neighbours playground and a read-only developer terminal.",
    type: "website",
  },
};

export default function LabPage() {
  return (
    <main id="app-content" className="min-h-screen px-6 pb-24 pt-28 sm:px-10 lg:px-16 lg:pt-36">
      <div className="mx-auto w-full max-w-[76rem]">
        <nav aria-label="Breadcrumb" className="mb-9">
          <ol className="flex items-center gap-2 text-sm text-ink-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-flame">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-ink">
              Lab
            </li>
          </ol>
        </nav>

        <header className="max-w-[52rem]">
          <p className="eyebrow">ENGINEERING LAB</p>
          <h1 className="mt-4 text-[clamp(2.7rem,7vw,5.8rem)] font-bold leading-[0.99] tracking-[-0.055em] text-ink">
            Where curiosity
            <span className="block font-serif font-normal italic text-flame">becomes code.</span>
          </h1>
          <p className="mt-6 max-w-[39rem] text-[clamp(1rem,1.55vw,1.2rem)] leading-relaxed text-ink-soft">
            Small, working experiments in algorithms, machine learning and developer tools. Everything
            here runs in your browser and stays honest about what it is — and what it is not.
          </p>
        </header>

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {experiments.map((experiment, index) => (
            <li key={experiment.id}>
              <SectionReveal delay={index * 0.05}>
                <Link
                  href={experiment.link}
                  className="editorial-card group flex h-full flex-col p-6 transition-colors hover:border-flame"
                >
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-ink-muted">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 text-[1.15rem] font-semibold tracking-tight text-ink transition-colors group-hover:text-flame">
                    {experiment.title}
                  </h2>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-soft">
                  {experiment.summary}
                </p>
                <ul className="mt-3 flex-1 space-y-1.5 border-t pt-3 text-[0.6875rem] leading-relaxed text-ink-muted" style={{ borderColor: "var(--editorial-border)" }}>
                  {experiment.capabilities.map((capability) => (
                    <li key={capability} className="flex gap-1.5">
                      <span className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-flame" aria-hidden="true" />
                      {capability}
                    </li>
                  ))}
                </ul>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-flame">
                    Open experiment
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </SectionReveal>
            </li>
          ))}
        </ol>

        <div className="mt-20 space-y-20 lg:mt-28 lg:space-y-28">
          <AlgorithmVisualizer />
          <KnnPlayground />
          <DevTerminal />
        </div>

        <SectionReveal>
          <div
            className="mt-20 rounded-[18px] border border-dashed px-7 py-9 text-center lg:mt-28"
            style={{ borderColor: "var(--editorial-border)" }}
          >
            <p className="font-serif text-[clamp(1.25rem,2.2vw,1.65rem)] italic text-ink">
              More experiments are being prepared.
            </p>
            <p className="mx-auto mt-2.5 max-w-[34rem] text-[0.875rem] leading-relaxed text-ink-muted">
              New experiments are prepared, verified and published here as they are finished. The
              current categories stay open:{" "}
              {labCategories.map((category) => category.label.toLowerCase()).join(", ")}.
            </p>
          </div>
        </SectionReveal>
      </div>
    </main>
  );
}

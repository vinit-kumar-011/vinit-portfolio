import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { milestones } from "@/data/milestones";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";

/** Compact homepage milestones; the full narrative lives on /about. */
export function DeveloperJourney() {
  return (
    <div>
      <SectionHeading
        eyebrow="06 / THE JOURNEY"
        lines={[<>A few dated <em className="font-serif font-normal italic text-flame">milestones.</em></>]}
        supporting="A concise timeline of selected project work. Open About for the longer context."
      />

      <ol className="mt-9 grid gap-4 lg:mt-12 lg:grid-cols-3">
        {milestones.map((milestone, index) => (
          <li key={milestone.id} className="h-full">
            <SectionReveal delay={index * 0.05} className="h-full">
              <article className="editorial-card-strong flex h-full flex-col p-5 sm:p-6">
                <time className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-flame">{milestone.date}</time>
                <h3 className="mt-3 text-base font-semibold leading-snug text-ink">{milestone.title}</h3>
                <p className="mt-2 text-sm leading-[1.7] text-ink-soft">{milestone.description}</p>
                <p className="mt-3 text-xs font-semibold text-ink-muted">{milestone.responsibility}</p>
                <Link href={milestone.projectPath} className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-semibold text-flame hover:underline">
                  Project details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            </SectionReveal>
          </li>
        ))}
      </ol>
      <p className="mt-5">
        <Link href="/about#journey" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-flame">
          Read the full journey <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </p>
    </div>
  );
}

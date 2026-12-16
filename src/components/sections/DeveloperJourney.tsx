"use client";

import { useRef } from "react";
import { milestones } from "@/data/milestones";
import { useProjectDialog } from "@/components/projects/ProjectPreviewDialog";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { TimelineProgress } from "@/components/motion/TimelineProgress";

/**
 * Section 04 — Developer Journey. Editorial vertical timeline with a
 * scroll-linked progress line (no pinning, no scroll interception).
 * Milestones are verified contexts only; participation is never described
 * as a victory, award or finalist achievement.
 */
export function DeveloperJourney() {
  const dialog = useProjectDialog();
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <div>
      <SectionHeading
        eyebrow="04 / THE JOURNEY"
        lines={[<>Progress is a <em className="font-serif font-normal italic text-flame">continuous</em> process.</>]}
        supporting="A record of the work so far — hackathons, platforms and prototypes that shaped how I think about engineering."
      />

      <div ref={trackRef} className="relative mt-12 lg:mt-16">
        <TimelineProgress targetRef={trackRef} />

        <ol className="space-y-12">
          {milestones.map((milestone, index) => (
            <SectionReveal key={milestone.id} delay={index * 0.05}>
              <li className="relative pl-10 sm:pl-[9.5rem]">
                {/* Marker */}
                <span
                  className="absolute left-0 top-1 flex h-[1.35rem] w-[1.35rem] items-center justify-center rounded-full sm:left-[6.45rem]"
                  style={{ background: "var(--bg)", border: "1.5px solid var(--flame)" }}
                  aria-hidden="true"
                >
                  <span className="h-[0.42rem] w-[0.42rem] rounded-full bg-flame" />
                </span>

                {/* Date rail */}
                <p className="mb-1.5 font-mono text-[0.75rem] uppercase tracking-[0.22em] text-flame sm:absolute sm:left-0 sm:top-0.5 sm:mb-0 sm:w-[4.9rem] sm:text-right">
                  {milestone.date}
                </p>

                <h3 className="text-[clamp(1.25rem,2.1vw,1.65rem)] font-semibold leading-snug tracking-tight text-ink">
                  {milestone.title}
                </h3>
                <p className="mt-2.5 max-w-[40rem] text-[0.9375rem] leading-[1.72] text-ink-soft">
                  {milestone.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <p
                    className="rounded-full border px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.13em] text-ink-muted"
                    style={{ borderColor: "var(--editorial-border)" }}
                  >
                    {milestone.responsibility}
                  </p>
                  {milestone.previewProjectId && (
                    <button
                      type="button"
                      onClick={() => dialog.open(milestone.previewProjectId as string)}
                      className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.13em] text-flame transition-opacity hover:opacity-75"
                      aria-label={`Open related project preview for ${milestone.title}`}
                    >
                      Project preview
                      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                        <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                      </svg>
                    </button>
                  )}
                </div>
              </li>
            </SectionReveal>
          ))}
        </ol>
      </div>
    </div>
  );
}

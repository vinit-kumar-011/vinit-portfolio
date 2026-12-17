"use client";

import { useCallback, useState, type ReactNode } from "react";
import { featuredProjects, type Project } from "@/data/projects";
import { useProjectDialog } from "@/components/projects/ProjectPreviewDialog";
import { ProjectCardStack } from "@/components/projects/ProjectCardStack";
import { ActiveProjectDetails } from "@/components/projects/ActiveProjectDetails";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { BriefReadyCompiler, PolarLogOps, ShramikAnalytics } from "@/components/hero/panel-previews";

const cardPreviews: Record<string, ReactNode> = {
  shramik: <ShramikAnalytics />,
  briefready: <BriefReadyCompiler />,
  polarlog: <PolarLogOps />,
};

/** BriefReady leads the stack; selection controls stay anchored above it. */
export function SelectedWork() {
  const dialog = useProjectDialog();
  const [order, setOrder] = useState<string[]>(() => featuredProjects.map((project) => project.id));

  const activeId = order[0];
  const active = featuredProjects.find((project) => project.id === activeId) as Project;
  const rotateNext = useCallback(() => setOrder((previous) => [...previous.slice(1), previous[0]]), []);
  const rotatePrev = useCallback(() => setOrder((previous) => [...previous.slice(-1), ...previous.slice(0, -1)]), []);
  const bringToFront = useCallback((id: string) => {
    setOrder((previous) => [id, ...previous.filter((entry) => entry !== id)]);
  }, []);

  return (
    <div className="relative">
      <SectionHeading
        eyebrow="01 / SELECTED WORK"
        lines={[<>Built with <em className="font-serif font-normal italic text-flame">purpose.</em></>]}
        supporting="A small selection of software work, with roles, evidence and prototype boundaries in view."
      />

      <div className="mt-9 grid items-start gap-8 lg:mt-12 lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] lg:gap-12">
        <SectionReveal delay={0.1} className="order-2 lg:order-1">
          <ActiveProjectDetails
            index={featuredProjects.findIndex((project) => project.id === active.id)}
            total={featuredProjects.length}
            name={active.name}
            tagline={active.tagline}
            category={active.category}
            context={active.context}
            summary={active.summary}
            role={active.role}
            contribution={active.contribution}
            status={active.status}
            maturity={active.maturity}
            stack={active.stack}
            links={active.links}
            onPreview={() => dialog.open(active.id)}
          />
        </SectionReveal>

        <SectionReveal delay={0.18} className="order-1 lg:order-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3" role="group" aria-label="Project stack controls">
            <div className="flex flex-wrap items-center gap-2">
              {featuredProjects.map((project, index) => {
                const selected = project.id === active.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => bringToFront(project.id)}
                    aria-pressed={selected}
                    data-project-selection={project.id}
                    className="min-h-11 rounded-full border px-3.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.11em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame sm:text-[0.6875rem] sm:tracking-[0.14em]"
                    style={{
                      borderColor: selected ? "var(--flame)" : "var(--editorial-border)",
                      color: selected ? "var(--flame)" : "var(--text-secondary)",
                      background: selected ? "color-mix(in srgb, var(--flame) 8%, transparent)" : "transparent",
                    }}
                  >
                    <span className="sr-only">Show {project.name} in front of the stack · </span>
                    {String(index + 1).padStart(2, "0")} {project.name}
                  </button>
                );
              })}
            </div>
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={rotatePrev}
                aria-label="Show previous project"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:border-flame hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame"
                style={{ borderColor: "var(--editorial-border)" }}
              >
                <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden="true"><path d="M9 2 4 7l5 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
              </button>
              <button
                type="button"
                onClick={rotateNext}
                aria-label="Show next project"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:border-flame hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame"
                style={{ borderColor: "var(--editorial-border)" }}
              >
                <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden="true"><path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
              </button>
            </div>
          </div>
          <ProjectCardStack
            projects={featuredProjects}
            order={order}
            previews={cardPreviews}
            onPrev={rotatePrev}
            onNext={rotateNext}
            onSelect={bringToFront}
            onOpenProject={(id) => dialog.open(id)}
          />
          <p className="mt-3 text-center text-[0.6875rem] leading-relaxed text-ink-muted">
            Drag, swipe or focus the stack and press ← → to browse.
          </p>
        </SectionReveal>
      </div>
    </div>
  );
}

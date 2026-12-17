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

/**
 * Section 01 — Selected Work. The signature interaction of the homepage:
 * an asymmetric split of active project details and a physical stack of
 * independently-keyed preview cards. Reordering is a deterministic circular
 * rotation of the card identities (SHRAMIK → BriefReady → PolarLog by
 * default); the info panel always mirrors the front card.
 */
export function SelectedWork() {
  const dialog = useProjectDialog();
  const [order, setOrder] = useState<string[]>(() => featuredProjects.map((p) => p.id));

  const activeId = order[0];
  const active = featuredProjects.find((p) => p.id === activeId) as Project;

  const rotateNext = useCallback(() => {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  }, []);
  const rotatePrev = useCallback(() => {
    setOrder((prev) => [...prev.slice(-1), ...prev.slice(0, -1)]);
  }, []);
  const bringToFront = useCallback((id: string) => {
    setOrder((prev) => [id, ...prev.filter((x) => x !== id)]);
  }, []);

  return (
    <div className="relative">
      {/* 01 — SELECTED WORK */}
      <SectionHeading
        eyebrow="01 / SELECTED WORK"
        lines={[
          <>
            Built with <em className="font-serif font-normal italic text-flame">purpose.</em>
          </>,
        ]}
        supporting="A collection of products, experiments and engineering challenges that reflect how I think, build and solve problems."
      />

      {/* Asymmetric split — 38% info / 62% card stack on desktop */}
      <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] lg:gap-14">
        <SectionReveal delay={0.1}>
          <ActiveProjectDetails
            index={featuredProjects.findIndex((p) => p.id === active.id)}
            total={featuredProjects.length}
            name={active.name}
            tagline={active.tagline}
            category={active.category}
            context={active.context}
            summary={active.summary}
            contribution={active.contribution}
            maturity={active.maturity}
            stack={active.stack}
            links={active.links}
            demoNote={active.demoNote}
            onPreview={() => dialog.open(active.id)}
          />

          {/* Direct selection + arrow controls */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {featuredProjects.map((project, index) => {
              const isActive = project.id === active.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => bringToFront(project.id)}
                  aria-pressed={isActive}
                  data-project-selection={project.id}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] transition-colors ${
                    isActive ? "border-flame text-flame" : "text-ink-muted hover:text-ink"
                  }`}
                  style={{ borderColor: isActive ? "var(--flame)" : "var(--editorial-border)" }}
                >
                  <span className="sr-only">Show {project.name} in front of the stack · </span>
                  {String(index + 1).padStart(2, "0")} {project.name}
                </button>
              );
            })}
            <span className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={rotatePrev}
                aria-label="Show previous project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-flame hover:text-flame"
                style={{ borderColor: "var(--editorial-border)" }}
              >
                <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M9 2 4 7l5 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={rotateNext}
                aria-label="Show next project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-flame hover:text-flame"
                style={{ borderColor: "var(--editorial-border)" }}
              >
                <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
              </button>
            </span>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.18}>
          <ProjectCardStack
            projects={featuredProjects}
            order={order}
            previews={cardPreviews}
            onPrev={rotatePrev}
            onNext={rotateNext}
            onSelect={bringToFront}
            onOpenProject={(id) => dialog.open(id)}
          />
          <p className="mt-4 text-center text-[0.6875rem] uppercase tracking-[0.18em] text-ink-muted">
            Drag, swipe or use ← → keys to move through the stack
          </p>
        </SectionReveal>
      </div>
    </div>
  );
}

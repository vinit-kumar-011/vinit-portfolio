"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { WalkthroughStep } from "@/data/case-studies";

type CaseStudyWalkthroughProps = {
  projectName: string;
  steps: WalkthroughStep[];
};

/** Keyboard-complete, no-autoplay tabs; content changes directly without motion. */
export function CaseStudyWalkthrough({ projectName, steps }: CaseStudyWalkthroughProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const activeStep = steps[activeIndex];

  const focusTab = (index: number) => {
    setActiveIndex(index);
    tabsRef.current[index]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (activeIndex + 1) % steps.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (activeIndex - 1 + steps.length) % steps.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = steps.length - 1;
    }
    if (nextIndex !== undefined) {
      event.preventDefault();
      focusTab(nextIndex);
    }
  };

  if (!activeStep) return null;

  return (
    <section aria-labelledby="case-walkthrough-title" className="mt-16 sm:mt-20">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow">HOW IT FITS TOGETHER</p>
          <h2 id="case-walkthrough-title" className="mt-3 text-[clamp(1.7rem,4vw,2.65rem)] font-semibold tracking-[-0.035em] text-ink">
            A closer walkthrough.
          </h2>
        </div>
        <p className="max-w-[25rem] text-sm leading-relaxed text-ink-muted">
          Select a step to explore the documented workflow. No autoplay; use arrow keys while a step is focused.
        </p>
      </div>

      <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(13rem,0.72fr)_minmax(0,1.28fr)]">
        <div role="tablist" aria-label={`${projectName} workflow`} aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {steps.map((step, index) => (
            <button
              key={step.id}
              ref={(node) => { tabsRef.current[index] = node; }}
              type="button"
              id={`case-tab-${step.id}`}
              role="tab"
              aria-selected={index === activeIndex}
              aria-controls={`case-panel-${step.id}`}
              tabIndex={index === activeIndex ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={onTabKeyDown}
              className={`min-h-12 shrink-0 rounded-xl border px-4 text-left text-[0.8125rem] font-semibold transition-colors lg:w-full ${index === activeIndex ? "text-ink" : "text-ink-muted hover:text-ink"}`}
              style={{
                borderColor: index === activeIndex ? "var(--flame)" : "var(--editorial-border)",
                background: index === activeIndex ? "var(--editorial-fill-strong)" : "transparent",
              }}
            >
              {step.label}
            </button>
          ))}
        </div>

        <div
          key={activeStep.id}
          id={`case-panel-${activeStep.id}`}
          role="tabpanel"
          aria-labelledby={`case-tab-${activeStep.id}`}
          tabIndex={0}
          className="editorial-card-strong min-h-[17rem] p-6 sm:p-8"
        >
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-flame">{activeStep.label}</p>
          <h3 className="mt-3 max-w-[38rem] text-[clamp(1.35rem,3vw,2rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
            {activeStep.title}
          </h3>
          <p className="mt-4 max-w-[45rem] text-[0.9375rem] leading-[1.8] text-ink-soft">{activeStep.description}</p>
          <p className="mt-6 border-l pl-4 text-[0.75rem] leading-relaxed text-ink-muted" style={{ borderColor: "var(--flame)" }}>
            <span className="font-semibold text-ink-soft">Evidence boundary · </span>{activeStep.evidenceNote}
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";

type ActiveProjectDetailsProps = {
  index: number;
  total: number;
  name: string;
  tagline: string;
  category: string;
  context?: string;
  summary: string;
  contribution: string;
  maturity: string;
  stack: string[];
  links: { caseStudy: string; repo: string; demo?: string };
  demoNote?: string;
  onPreview: () => void;
};

/**
 * Active project information panel (left column of the Selected Work
 * showcase). Longer facts use progressive disclosure so the main
 * presentation stays clean.
 */
export function ActiveProjectDetails({
  index,
  total,
  name,
  tagline,
  category,
  context,
  summary,
  contribution,
  maturity,
  stack,
  links,
  demoNote,
  onPreview,
}: ActiveProjectDetailsProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div aria-live="polite">
      <p className="flex items-center gap-2.5 font-mono text-[0.6875rem] text-ink-muted">
        <span className="text-flame">{String(index + 1).padStart(2, "0")}</span>
        <span className="h-px w-5" style={{ background: "var(--divider)" }} aria-hidden="true" />
        <span>{String(total).padStart(2, "0")}</span>
        <span className="ml-2 uppercase tracking-[0.18em]">{category}</span>
      </p>

      <h3 className="mt-4 text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink">
        {name}
      </h3>
      <p className="mt-2 font-serif text-[clamp(1.15rem,1.8vw,1.45rem)] italic text-flame">
        {tagline}
      </p>
      {context && (
        <p className="mt-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
          {context}
        </p>
      )}

      <p className="mt-4 max-w-[32rem] text-[0.9375rem] leading-[1.7] text-ink-soft">{summary}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {stack.map((tech) => (
          <li key={tech} className="skill-chip">
            {tech}
          </li>
        ))}
      </ul>

      {/* Progressive disclosure — verified contribution + maturity */}
      <div className="mt-5">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-ink-soft transition-colors hover:text-flame"
        >
          <svg
            viewBox="0 0 12 12"
            className={`h-2.5 w-2.5 transition-transform duration-300 ${expanded ? "rotate-90" : ""}`}
            aria-hidden="true"
          >
            <path d="M4 2.5 8 6l-4 3.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
          Project details
        </button>
        <div
          className="grid transition-[grid-template-rows] duration-[400ms] ease-out"
          style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <dl className="mt-4 space-y-3 border-l pl-4" style={{ borderColor: "var(--divider)" }}>
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  Contribution
                </dt>
                <dd className="mt-1 max-w-[30rem] text-[0.875rem] leading-relaxed text-ink-soft">
                  {contribution}
                </dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  Maturity
                </dt>
                <dd className="mt-1 max-w-[30rem] text-[0.875rem] leading-relaxed text-ink-soft">
                  {maturity}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onPreview}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.875rem] font-semibold shadow-[0_12px_28px_-12px_rgba(255,161,92,0.55)] transition-transform duration-300 hover:-translate-y-0.5"
          style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}
          aria-label={`Open ${name} project preview`}
        >
          Preview
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
            <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </button>
        <Link
          href={links.caseStudy}
          className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[0.875rem] font-semibold text-ink transition-colors hover:border-flame hover:text-flame"
          style={{ borderColor: "var(--editorial-border)" }}
        >
          Case study
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
            <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </Link>
        {links.repo && (
          <a
            href={links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[0.875rem] font-semibold text-ink transition-colors hover:border-flame hover:text-flame"
            style={{ borderColor: "color-mix(in srgb, var(--text-primary) 26%, transparent)" }}

          >
            Repository
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
              <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </a>
        )}
        {links.demo && (
          <a
            href={links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[0.875rem] font-semibold text-ink transition-colors hover:border-flame hover:text-flame"
            style={{ borderColor: "color-mix(in srgb, var(--text-primary) 26%, transparent)" }}
            aria-describedby={demoNote ? "project-demo-note" : undefined}
          >
            Live demo
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
              <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </a>
        )}
      </div>
      {demoNote && (
        <p id="project-demo-note" className="mt-3 max-w-[34rem] text-[0.6875rem] leading-relaxed text-ink-muted">
          {demoNote}
        </p>
      )}
    </div>
  );
}

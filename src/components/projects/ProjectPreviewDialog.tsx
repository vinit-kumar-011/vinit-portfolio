"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { featuredProjects, type Project } from "@/data/projects";
import {
  BriefReadyCompiler,
  PolarLogOps,
  ShramikAnalytics,
} from "@/components/hero/panel-previews";

type DialogContextValue = {
  open: (projectId: string) => void;
};

const DialogContext = createContext<DialogContextValue>({ open: () => {} });

export function useProjectDialog() {
  return useContext(DialogContext);
}

const dialogPreviews: Record<string, ReactNode> = {
  shramik: <ShramikAnalytics />,
  briefready: <BriefReadyCompiler />,
  polarlog: <PolarLogOps />,
};

function LinkButton({ href, label, icon, describedBy }: { href: string; label: string; icon: ReactNode; describedBy?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-describedby={describedBy}
      className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[0.8125rem] font-semibold transition-colors hover:border-flame hover:text-flame"
      style={{ borderColor: "var(--divider)" }}
    >
      {icon}
      {label}
    </a>
  );
}

function ProjectPreviewDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `project-dialog-${project.id}`;

  // Initial focus + focus trap + Escape.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.28 }}
    >
      <button
        type="button"
        aria-label="Close project preview"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
        style={{ background: "var(--scrim-left)" }}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="glass-panel relative max-h-[86svh] w-full max-w-[42rem] overflow-y-auto rounded-[20px] p-6 sm:p-8"
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.98 }}
        transition={
          reduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 260, damping: 26, mass: 0.8 }
        }
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border"
          style={{ borderColor: "var(--divider)" }}
          aria-label="Close project preview"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        <p className="eyebrow">{project.category}</p>
        <h2 id={titleId} className="mt-3 text-[1.65rem] font-bold leading-tight">
          {project.name}
        </h2>
        <p className="mt-1.5 font-serif text-[1.05rem] italic" style={{ color: "var(--flame)" }}>
          {project.tagline}
        </p>
        {project.context && (
          <p className="mt-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
            {project.context}
          </p>
        )}
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">{project.summary}</p>

        <div className="mt-5">
          <p className="eyebrow">Contribution</p>
          <p className="mt-1.5 text-sm text-ink-soft">{project.contribution}</p>
        </div>

        <div className="mt-5">
          <p className="eyebrow">Maturity</p>
          <p className="mt-1.5 text-sm text-ink-soft">{project.maturity}</p>
        </div>

        {project.stack.length > 0 && (
          <div className="mt-5">
            <p className="eyebrow">Stack</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border px-2.5 py-1 text-[0.6875rem] font-medium"
                  style={{ borderColor: "var(--divider)" }}
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6">
          <p className="eyebrow">Conceptual preview</p>
          <div className="mt-2 overflow-hidden rounded-[14px] border" style={{ borderColor: "var(--divider)" }}>
            {dialogPreviews[project.id] ?? (
              <div className="flex h-40 items-center justify-center text-[0.6875rem] uppercase tracking-widest text-ink-muted">
                Visual preview in preparation
              </div>
            )}
          </div>
          <p className="mt-2 text-[0.6875rem] text-ink-muted">
            Conceptual UI visualisation — not a product screenshot. Authentic screenshots replace
            this placeholder when supplied.
          </p>
        </div>

        {(project.links.caseStudy || project.links.repo || project.links.demo) && (
          <div className="mt-6 flex flex-wrap gap-2.5">
            {project.links.caseStudy && (
              <Link
                href={project.links.caseStudy}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[0.8125rem] font-semibold transition-colors hover:border-flame hover:text-flame"
                style={{ borderColor: "var(--divider)" }}
              >
                Read case study
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                  <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
              </Link>
            )}
            {project.links.repo && (
              <LinkButton
                href={project.links.repo}
                label="Repository"
                icon={
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true" fill="currentColor">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                  </svg>
                }
              />
            )}
            {project.links.demo && (
              <LinkButton
                href={project.links.demo}
                label="Live demo"
                describedBy={project.demoNote ? "dialog-demo-note" : undefined}
                icon={
                  <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                    <path
                      d="M3 9 9 3M4 3h5v5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                }
              />
            )}
          </div>
        )}
        {project.demoNote && (
          <p id="dialog-demo-note" className="mt-3 text-[0.6875rem] leading-relaxed text-ink-muted">
            {project.demoNote}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}

export function ProjectDialogProvider({ children }: { children: ReactNode }) {
  const [projectId, setProjectId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((id: string) => {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setProjectId(id);
  }, []);

  const close = useCallback(() => {
    setProjectId(null);
    // Restore keyboard focus to the trigger after unmount.
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const project = projectId ? featuredProjects.find((p) => p.id === projectId) ?? null : null;

  return (
    <DialogContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {project && <ProjectPreviewDialog project={project} onClose={close} />}
      </AnimatePresence>
    </DialogContext.Provider>
  );
}

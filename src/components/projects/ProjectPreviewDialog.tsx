"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { featuredProjects, type Project } from "@/data/projects";

type DialogContextValue = {
  open: (projectId: string) => void;
};

const DialogContext = createContext<DialogContextValue>({ open: () => {} });

const LazyProjectPreview = dynamic(
  () => import("./ProjectPreviewDialogContent").then((module) => module.ProjectPreviewDialogFrame),
  { ssr: false },
);

export function useProjectDialog() {
  return useContext(DialogContext);
}

/**
 * Owns only the tiny open/close context on initial render. Motion, preview art
 * and modal focus management are downloaded after a visitor explicitly opens a
 * project preview, keeping unused dialog code out of the first viewport.
 */
export function ProjectDialogProvider({ children }: { children: ReactNode }) {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [hasOpenedDialog, setHasOpenedDialog] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((id: string) => {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setHasOpenedDialog(true);
    setProjectId(id);
  }, []);

  const close = useCallback(() => {
    setProjectId(null);
    // Restore keyboard focus to the trigger after the exit transition unmounts.
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const project: Project | null = projectId
    ? featuredProjects.find((candidate) => candidate.id === projectId) ?? null
    : null;

  return (
    <DialogContext.Provider value={{ open }}>
      {children}
      {hasOpenedDialog && <LazyProjectPreview project={project} onClose={close} />}
    </DialogContext.Provider>
  );
}

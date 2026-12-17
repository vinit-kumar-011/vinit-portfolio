"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";
import type { Project } from "@/data/projects";
import { ProjectShowcaseCard } from "./ProjectShowcaseCard";

type SlotTransform = {
  x: string;
  y: number;
  scale: number;
  rotate: number;
  rotateY: number;
  zIndex: number;
};

/**
 * Depth slots — front card dominates; the two behind are offset, scaled down
 * and rotated in perspective. Percentages scale with the card width, so the
 * physical composition holds at every breakpoint.
 */
const slots: SlotTransform[] = [
  { x: "0%", y: 0, scale: 1, rotate: 0, rotateY: -5, zIndex: 30 },
  { x: "10%", y: -26, scale: 0.89, rotate: 2.6, rotateY: -13, zIndex: 20 },
  { x: "19%", y: -58, scale: 0.79, rotate: 5.2, rotateY: -19, zIndex: 10 },
];

type ProjectCardStackProps = {
  projects: Project[];
  /** Ids ordered front → back. */
  order: string[];
  previews: Record<string, ReactNode>;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (id: string) => void;
  onOpenProject: (id: string) => void;
};

/**
 * Signature project card stack (Phase E1).
 *
 * A genuine stack of independent, keyed preview cards. Reordering is
 * physical: each card animates between depth-slot transforms derived from a
 * deterministic circular ordering, so the outgoing front card visibly
 * travels behind the stack while the next card advances. Motion owns every
 * transform (layout/stack states); GSAP is not involved.
 *
 * Interaction: prev/next buttons, keyboard arrows while focused, mobile
 * swipe, clicking a background card to bring it forward, clicking the front
 * card to open its project dialog. No autoplay. Reduced motion swaps the
 * spring for an instant reorder.
 */
export function ProjectCardStack({
  projects,
  order,
  previews,
  onPrev,
  onNext,
  onSelect,
  onOpenProject,
}: ProjectCardStackProps) {
  const reduced = useReducedMotion();
  // A swipe/drag ends with a synthetic click on the card — suppress it so
  // dragging reorders the stack instead of opening the project dialog.
  const suppressClick = useRef(false);

  const transition = reduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 118, damping: 19, mass: 1 };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured project preview stack"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          onNext();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          onPrev();
        }
      }}
      className="relative rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-flame"
    >
      <motion.div
        drag="x"
        dragSnapToOrigin
        dragElastic={0.06}
        dragConstraints={{ left: 0, right: 0 }}
        onDragStart={() => {
          suppressClick.current = true;
        }}
        onDragEnd={(_event, info) => {
          const delta = info.offset.x;
          if (delta < -55) onNext();
          else if (delta > 55) onPrev();
        }}
        className="relative h-[clamp(17.5rem,27vw,23.5rem)] cursor-grab active:cursor-grabbing"
        style={{ perspective: 1500, touchAction: "pan-y" }}
      >
        {projects.map((project) => {
          const slot = Math.max(0, order.indexOf(project.id));
          const target = slots[slot];
          const isFront = slot === 0;
          return (
            <motion.div
              key={project.id}
              role="button"
              tabIndex={0}
              onPointerDown={() => {
                suppressClick.current = false;
              }}
              onClick={() => {
                if (suppressClick.current) {
                  suppressClick.current = false;
                  return;
                }
                if (isFront) onOpenProject(project.id);
                else onSelect(project.id);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  if (isFront) onOpenProject(project.id);
                  else onSelect(project.id);
                }
              }}
              aria-pressed={isFront}
              data-project-id={project.id}
              data-project-name={project.name}
              className="absolute left-0 top-0 w-[84%] cursor-pointer rounded-[20px] text-left will-change-transform focus-visible:ring-2 focus-visible:ring-flame"
              initial={false}
              animate={{
                x: target.x,
                y: target.y,
                scale: target.scale,
                rotate: target.rotate,
                rotateY: target.rotateY,
              }}
              transition={transition}
              style={{
                zIndex: target.zIndex,
                transformPerspective: 1500,
              }}
            >
              <span className="sr-only">
                {isFront
                  ? `Open ${project.name} project preview`
                  : `Bring ${project.name} to front of the stack`}
              </span>
              <div aria-hidden="true" className="block">
                <ProjectShowcaseCard project={project} preview={previews[project.id]} dimmed={!isFront} />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

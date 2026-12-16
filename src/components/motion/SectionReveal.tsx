"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

const emptySubscribe = () => () => {};

/**
 * Hydration-safe "client armed" flag: the first client render uses the
 * server snapshot (false), matching SSR output exactly; the flip to true
 * happens after hydration as a normal state update.
 */
function useArmed() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

/**
 * One-shot viewport reveal. Rendering is hydration-deterministic: server and
 * first client paint show the content at rest (visible, no hidden inline
 * styles), and the reveal animation arms only after hydration. Content
 * therefore stays visible even if JavaScript never runs; reduced motion
 * swaps the reveal for an instant state change.
 */
export function SectionReveal({
  children,
  delay = 0,
  y = 26,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -8% 0px" });
  const armed = useArmed();
  const reduced = useReducedMotion();
  const hidden = armed && !inView;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? y : 0 }}
      transition={{
        duration: hidden ? 0 : reduced ? 0 : 0.75,
        delay: hidden ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/** Masked single-line reveal for section headlines. */
export function MaskLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  // Observe the mask wrapper (the translated inner span is clipped outside
  // the mask box, so observing it would never register an intersection).
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const armed = useArmed();
  const reduced = useReducedMotion();
  const hidden = armed && !inView;

  return (
    <span ref={ref} className="mask-line">
      <motion.span
        className="mask-inner"
        initial={false}
        animate={{ y: hidden ? "112%" : "0%" }}
        transition={{
          duration: hidden ? 0 : reduced ? 0 : 0.85,
          delay: hidden ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

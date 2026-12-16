"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useSyncExternalStore, type RefObject } from "react";

const emptySubscribe = () => () => {};

/**
 * Scroll-linked timeline progress line (Motion owns this transform).
 * The line fills as the journey section moves through the viewport —
 * no pinning, no scroll interception. Transform state is hydration-safe:
 * nothing is rendered server-side and the spring arms after hydration.
 */
export function TimelineProgress({ targetRef }: { targetRef: RefObject<HTMLElement | null> }) {
  const armed = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 72%", "end 58%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.6 });

  return (
    <div
      className="absolute bottom-2 left-[0.6rem] top-2 w-px sm:left-[7.05rem]"
      style={{ background: "var(--divider)" }}
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full origin-top"
        initial={false}
        style={
          armed
            ? {
                scaleY: reduced ? 1 : scaleY,
                background: "linear-gradient(180deg, var(--flame), var(--lavender))",
              }
            : { background: "linear-gradient(180deg, var(--flame), var(--lavender))" }
        }
      />
    </div>
  );
}

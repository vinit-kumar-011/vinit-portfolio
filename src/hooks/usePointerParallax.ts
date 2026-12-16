"use client";

import { useMotionValue, useSpring, useReducedMotion, type MotionValue } from "motion/react";
import { useEffect } from "react";

export type ParallaxMotion = {
  x: MotionValue<number>;
  y: MotionValue<number>;
};

/**
 * Shared pointer parallax controller (Phase 2-C).
 *
 * One pointer listener feeds two normalised motion values (−1..1) smoothed
 * with springs; each layer derives its own displacement with `useTransform`
 * so no React state updates occur per pointer event. Disabled on touch
 * devices and when reduced motion is preferred.
 */
export function usePointerParallax(): ParallaxMotion {
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 48, damping: 19, mass: 0.7 });
  const y = useSpring(rawY, { stiffness: 48, damping: 19, mass: 0.7 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || reduced) return;

    const onMove = (event: PointerEvent) => {
      rawX.set((event.clientX / window.innerWidth) * 2 - 1);
      rawY.set((event.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawX, rawY, reduced]);

  return { x, y };
}

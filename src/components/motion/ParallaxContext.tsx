"use client";

import { createContext } from "react";
import { motionValue, type MotionValue } from "motion/react";

export type ParallaxContextValue = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  /** Ambient animations run only while the hero is active (in view, tab visible). */
  active: boolean;
};

const idle = () => motionValue(0);

/**
 * Shared pointer-parallax + ambient-activity context. Layers subscribe to the
 * same normalised motion values with per-layer multipliers.
 */
export const ParallaxContext = createContext<ParallaxContextValue>({
  x: idle(),
  y: idle(),
  active: true,
});

export type StudioMode = "spring" | "tween";
export type StudioEasing = "linear" | "easeIn" | "easeOut" | "easeInOut";

export type StudioSettings = {
  stiffness: number;
  damping: number;
  mass: number;
  duration: number;
  easing: StudioEasing;
};

export const STUDIO_LIMITS = {
  stiffness: { min: 60, max: 500, step: 10 },
  damping: { min: 8, max: 55, step: 1 },
  mass: { min: 0.3, max: 2.5, step: 0.1 },
  duration: { min: 0.2, max: 2.5, step: 0.1 },
  easing: ["linear", "easeIn", "easeOut", "easeInOut"] as const,
};

export const DEFAULT_STUDIO_SETTINGS: Readonly<StudioSettings> = {
  stiffness: 220,
  damping: 22,
  mass: 0.8,
  duration: 0.7,
  easing: "easeInOut",
};

export type StudioTransition =
  | {
      type: "spring";
      stiffness: number;
      damping: number;
      mass: number;
      repeat?: number;
      repeatType?: "reverse";
    }
  | {
      duration: number;
      ease: StudioEasing;
      repeat?: number;
      repeatType?: "reverse";
    };

function clamp(value: number, min: number, max: number, fallback: number) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function clampStudioSettings(settings: Partial<StudioSettings>): StudioSettings {
  const easing = STUDIO_LIMITS.easing.includes(settings.easing as StudioEasing)
    ? settings.easing as StudioEasing
    : DEFAULT_STUDIO_SETTINGS.easing;

  return {
    stiffness: clamp(settings.stiffness ?? DEFAULT_STUDIO_SETTINGS.stiffness, STUDIO_LIMITS.stiffness.min, STUDIO_LIMITS.stiffness.max, DEFAULT_STUDIO_SETTINGS.stiffness),
    damping: clamp(settings.damping ?? DEFAULT_STUDIO_SETTINGS.damping, STUDIO_LIMITS.damping.min, STUDIO_LIMITS.damping.max, DEFAULT_STUDIO_SETTINGS.damping),
    mass: clamp(settings.mass ?? DEFAULT_STUDIO_SETTINGS.mass, STUDIO_LIMITS.mass.min, STUDIO_LIMITS.mass.max, DEFAULT_STUDIO_SETTINGS.mass),
    duration: clamp(settings.duration ?? DEFAULT_STUDIO_SETTINGS.duration, STUDIO_LIMITS.duration.min, STUDIO_LIMITS.duration.max, DEFAULT_STUDIO_SETTINGS.duration),
    easing,
  };
}

export function defaultStudioSettings(): StudioSettings {
  return { ...DEFAULT_STUDIO_SETTINGS };
}

export function createStudioTransition(
  mode: StudioMode,
  settings: StudioSettings,
  loop = false,
): StudioTransition {
  const repeat = loop ? { repeat: Infinity as number, repeatType: "reverse" as const } : {};
  if (mode === "spring") {
    return {
      type: "spring",
      stiffness: settings.stiffness,
      damping: settings.damping,
      mass: settings.mass,
      ...repeat,
    };
  }
  return {
    duration: settings.duration,
    ease: settings.easing,
    ...repeat,
  };
}

function transitionSource(transition: StudioTransition): string {
  const entries = Object.entries(transition).map(([key, value]) => {
    const literal = typeof value === "string" ? JSON.stringify(value) : value === Infinity ? "Infinity" : String(value);
    return `${key}: ${literal}`;
  });
  return `{ ${entries.join(", ")} }`;
}

/** Fixed, non-executable example that mirrors the active demo transition. */
export function buildMotionSnippet(mode: StudioMode, settings: StudioSettings): string {
  const transition = createStudioTransition(mode, settings, true);
  return [
    'import { motion } from "motion/react";',
    "",
    "export function StackedCard() {",
    "  return (",
    "    <motion.div",
    '      initial={{ y: 36, opacity: 0, rotate: -4, scale: 0.94 }}',
    '      animate={{ y: [0, -18], opacity: 1, rotate: [0, 4], scale: 1 }}',
    `      transition={${transitionSource(transition)}}`,
    "    >",
    "      Review the suggestion against its source.",
    "    </motion.div>",
    "  );",
    "}",
  ].join("\n");
}

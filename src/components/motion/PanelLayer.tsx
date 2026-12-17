"use client";

import { motion, useReducedMotion, useTransform } from "motion/react";
import { useContext, useState, type ReactNode } from "react";
import { ParallaxContext } from "./ParallaxContext";

export type PanelRotation = { x: number; y: number; z: number };
export type PanelDepth = "far" | "mid" | "near";

type PanelLayerProps = {
  /** Positioning + entrance classes live on the outermost wrapper. */
  className?: string;
  restRotation: PanelRotation;
  depth: PanelDepth;
  /** Ambient float parameters (independent phase + duration per panel). */
  float?: { ampY: number; ampX: number; rot: number; duration: number; delay: number };
  interactive?: boolean;
  onOpen?: () => void;
  label?: string;
  children: ReactNode;
};

const parallaxAmp: Record<PanelDepth, number> = {
  far: 11,
  mid: 14,
  near: 18,
};

const defaultFloat = { ampY: 7, ampX: 3, rot: 0.9, duration: 9, delay: 0 };

/**
 * Motion layer stack for floating panels (Phase 2-B/C/E).
 *
 * Transform ownership — one owner per element, so Motion and GSAP never
 * control the same transform:
 *   · outer wrapper  → GSAP entrance (data-entrance="panel")
 *   · parallax div   → Motion pointer parallax (shared motion values)
 *   · ambient div    → Motion ambient float (independent repeat loops)
 *   · hover div      → Motion spring hover + perspective rotation
 */
export function PanelLayer({
  className,
  restRotation,
  depth,
  float = defaultFloat,
  interactive = false,
  onOpen,
  label,
  children,
}: PanelLayerProps) {
  const { x: parallaxX, y: parallaxY, active } = useContext(ParallaxContext);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const px = useTransform(parallaxX, (v) => v * parallaxAmp[depth]);
  const py = useTransform(parallaxY, (v) => v * parallaxAmp[depth]);

  const floatEnabled = active && !reduced;
  const hoverActive = hovered && interactive;

  const hoverTarget = hoverActive
    ? {
        y: -7,
        scale: 1.025,
        rotateX: restRotation.x * 0.22,
        rotateY: restRotation.y * 0.22,
        rotate: restRotation.z * 0.22,
      }
    : {
        y: 0,
        scale: 1,
        rotateX: restRotation.x,
        rotateY: restRotation.y,
        rotate: restRotation.z,
      };

  const inner = (
    <motion.div style={{ x: px, y: py }} className="will-change-transform">
      <motion.div
        animate={
          floatEnabled
            ? {
                x: [0, float.ampX, 0, -float.ampX * 0.6, 0],
                y: [0, -float.ampY, 0, float.ampY * 0.55, 0],
                rotate: [0, float.rot, 0, -float.rot * 0.7, 0],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          floatEnabled
            ? {
                duration: float.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: float.delay,
              }
            : { duration: 0.5 }
        }
        className="will-change-transform"
      >
        <motion.div
          animate={hoverTarget}
          transition={{ type: "spring", stiffness: 230, damping: 21, mass: 0.7 }}
          style={{ transformPerspective: 1250 }}
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          className="will-change-transform"
        >
          <div className="relative">{children}</div>
          {interactive && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.625rem] font-semibold"
              style={{
                background: "color-mix(in srgb, var(--flame) 88%, transparent)",
                color: "var(--btn-primary-text)",
              }}
              animate={{ opacity: hoverActive ? 1 : 0, y: hoverActive ? 0 : 4 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
            >
              View project
              <svg viewBox="0 0 12 12" className="h-2 w-2" aria-hidden="true">
                <path
                  d="M3 9 9 3M4 3h5v5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );

  return (
    <div data-entrance="panel" className={className}>
      {interactive ? (
        <button
          type="button"
          onClick={onOpen}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="panel-interactive block w-full appearance-none rounded-[16px] bg-transparent p-0 text-left"
        >
          {label && <span className="sr-only">{label}</span>}
          {inner}
        </button>
      ) : (
        <div className="pointer-events-none">{inner}</div>
      )}
    </div>
  );
}

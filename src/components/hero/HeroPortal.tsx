"use client";

import Image from "next/image";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useContext } from "react";
import { ParallaxContext } from "@/components/motion/ParallaxContext";

/**
 * Layer 2 — the illuminated circular portal.
 *
 * A dedicated true-alpha ring asset (emitted colour + intensity matte) so the
 * glow composites naturally over either landscape. Soft radial haze, inner
 * illumination and wide light scattering integrate the ring with the terrain
 * instead of stacking neon on top of it.
 *
 * Transform ownership: GSAP entrance (outer inner div), Motion pointer
 * parallax (mid wrapper), Motion ambient breathing (glow layers only).
 */
export function HeroPortal() {
  const { x: px, y: py, active } = useContext(ParallaxContext);
  const reduced = useReducedMotion();
  const x = useTransform(px, (v) => v * 10);
  const y = useTransform(py, (v) => v * 10);
  const breathe = active && !reduced;

  return (
    <div
      className="hero-portal pointer-events-none absolute z-[2] aspect-square -translate-x-1/2 -translate-y-1/2 left-[56%] top-[18svh] w-[min(36svh,64vw)] lg:left-[68.5%] lg:top-[49%] lg:w-[clamp(340px,min(70vh,44vw),760px)]"
      aria-hidden="true"
    >
      <div data-entrance="portal" className="absolute inset-0">
        <motion.div style={{ x, y }} className="absolute inset-0 will-change-transform">
          {/* Wide environmental light scattering */}
          <div
            className="absolute inset-[-52%] rounded-full"
            style={{
              background: "radial-gradient(circle, var(--portal-scatter) 0%, transparent 66%)",
            }}
          />
          {/* Warm ambient bloom around the ring — gentle portal breathing */}
          <motion.div
            className="absolute inset-[-32%] rounded-full"
            style={{
              background: "radial-gradient(circle, var(--portal-haze) 0%, transparent 62%)",
            }}
            animate={
              breathe
                ? { opacity: [0.82, 1, 0.88, 0.82], scale: [1, 1.045, 0.99, 1] }
                : { opacity: 1, scale: 1 }
            }
            transition={
              breathe
                ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.5 }
            }
          />
          {/* Gentle illumination inside the ring */}
          <motion.div
            className="absolute inset-[6%] rounded-full"
            style={{
              background: "radial-gradient(circle, var(--portal-core) 0%, transparent 72%)",
            }}
            animate={
              breathe
                ? { opacity: [1, 0.86, 1], scale: [1, 1.03, 1] }
                : { opacity: 1, scale: 1 }
            }
            transition={
              breathe
                ? { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }
                : { duration: 0.5 }
            }
          />
          <Image
            src="/assets/hero/portal-ring.webp"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 30vw, 58vw"
            className="object-contain"
            style={{
              filter:
                "drop-shadow(0 0 16px rgba(255, 172, 104, 0.5)) drop-shadow(0 0 52px rgba(255, 150, 84, 0.32))",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

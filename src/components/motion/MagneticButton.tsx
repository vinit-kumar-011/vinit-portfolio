"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  /** Maximum pointer attraction in px (spec: ~6px). */
  max?: number;
};

/**
 * Pointer-responsive magnetic wrapper (Phase 2-G). The wrapped control drifts
 * toward the cursor (max ~6px) and springs back; native click behaviour is
 * untouched. No effect on touch devices or reduced motion. Wrap the CTA
 * anchor itself — never nest interactive elements.
 */
export function MagneticButton({ children, max = 6 }: MagneticButtonProps) {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 210, damping: 17, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 210, damping: 17, mass: 0.5 });

  const onMove = (event: React.MouseEvent) => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-max, Math.min(max, dx * 0.22)));
    y.set(Math.max(-max, Math.min(max, dy * 0.22)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={reset} className="inline-block">
      <motion.div style={{ x, y, display: "inline-block" }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

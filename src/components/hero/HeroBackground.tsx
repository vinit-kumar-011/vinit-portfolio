"use client";

import Image from "next/image";
import { motion, useTransform } from "motion/react";
import { useContext } from "react";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/useMounted";
import { ParallaxContext } from "@/components/motion/ParallaxContext";

/**
 * Layer 1 — environmental background.
 * Renders the cinematic landscape for the active theme. The dark landscape is
 * server-rendered and prioritised; the daylight counterpart swaps in after
 * hydration when the light theme is active. Subtle pointer parallax (~6px)
 * deepens the scene; the image is slightly oversized so edges never show.
 */
export function HeroBackground() {
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const { x: px, y: py } = useContext(ParallaxContext);

  const x = useTransform(px, (v) => v * 6);
  const y = useTransform(py, (v) => v * 4);
  const isLight = mounted && resolvedTheme === "light";

  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <div data-entrance="bg" className="absolute inset-0">
        <motion.div style={{ x, y }} className="absolute inset-0 will-change-transform">
          <Image
            src={isLight ? "/assets/hero/landscape-light.webp" : "/assets/hero/landscape-dark.webp"}
            alt=""
            fill
            loading="eager"
            fetchPriority="low"
            sizes="100vw"
            className="scale-[1.04] object-cover object-[center_46%]"
          />
        </motion.div>
      </div>
    </div>
  );
}

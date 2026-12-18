"use client";

import Image from "next/image";
import { motion, useTransform } from "motion/react";
import { useContext } from "react";
import { ParallaxContext } from "@/components/motion/ParallaxContext";

/**
 * Layer 3 — the human subject.
 *
 * Symbolic artwork: a contemplative silhouetted figure looking toward the
 * illuminated horizon. Not a portrait of the site owner. The asset is a keyed
 * cutout so it can be swapped through configuration when a real photograph is
 * supplied later. A soft contact shadow grounds the figure on the terrain in
 * both themes. Gentle parallax (~4.5px) separates the figure from the sky.
 */
export function HeroSubject() {
  const { x: px, y: py } = useContext(ParallaxContext);
  const x = useTransform(px, (v) => v * 4.5);
  const y = useTransform(py, (v) => v * 3);

  return (
    <div
      className="hero-subject pointer-events-none absolute z-[4] left-[31%] top-[16svh] w-[54vw] sm:left-[30%] sm:top-[14svh] sm:w-[56vw] md:w-[44vw] lg:left-[44.5%] lg:top-auto lg:bottom-[7%] lg:w-[clamp(310px,35vw,580px)]"
      aria-hidden="true"
    >
      <div data-entrance="subject">
        <motion.div style={{ x, y }} className="will-change-transform">
          <div className="relative">
            {/* Contact shadow on the terrain */}
            <div
              className="absolute inset-x-[8%] bottom-[1%] h-[14%] rounded-[50%]"
              style={{
                background:
                  "radial-gradient(50% 50% at 50% 50%, color-mix(in srgb, var(--bg) 62%, transparent) 0%, transparent 72%)",
                filter: "blur(10px)",
              }}
            />
            <Image
              src="/assets/hero/subject.webp"
              alt=""
              width={832}
              height={684}
              loading="eager"
              fetchPriority="low"
              sizes="(min-width: 1024px) 35vw, 58vw"
              className="relative h-auto w-full"
              style={{
                WebkitMaskImage: "linear-gradient(180deg, #000 90%, transparent 100%)",
                maskImage: "linear-gradient(180deg, #000 90%, transparent 100%)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

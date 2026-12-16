"use client";

import { useEffect, useRef } from "react";
import { useHeroActivity } from "@/hooks/useHeroActivity";
import { usePointerParallax } from "@/hooks/usePointerParallax";
import { ParallaxContext } from "@/components/motion/ParallaxContext";
import { runCinematicEntrance } from "@/components/motion/cinematicEntrance";
import { HeroAtmosphere } from "./HeroAtmosphere";
import { HeroBackground } from "./HeroBackground";
import { HeroControls } from "./HeroControls";
import { HeroIntroduction } from "./HeroIntroduction";
import { HeroMetrics } from "./HeroMetrics";
import { HeroPortal } from "./HeroPortal";
import { HeroSubject } from "./HeroSubject";
import { HeroTechStack } from "./HeroTechStack";
import { FloatingPanels } from "./FloatingPanels";

/**
 * Cinematic full-screen hero — "Beyond the Interface".
 *
 * Layer order (back → front):
 *   1. Environmental landscape        (HeroBackground)
 *   2. Gradient scrims / atmosphere   (HeroAtmosphere)
 *   3. Illuminated portal ring        (HeroPortal)
 *   4. Human subject                  (HeroSubject)
 *   5. Floating software panels       (FloatingPanels)
 *   6. HTML content + controls        (below)
 *
 * Motion orchestration: GSAP owns the first-visit entrance timeline and the
 * scroll handoff (data-entrance / data-scroll-group); Motion owns pointer
 * parallax, ambient float, hover springs and the portal breathing. One owner
 * per transform — the libraries never touch the same element.
 */
export function CinematicHero() {
  const heroRef = useRef<HTMLElement>(null);
  const parallax = usePointerParallax();
  const active = useHeroActivity(heroRef);
  const entranceStarted = useRef(false);

  // Phase 2-A: coordinated first-visit entrance. Skipped for reduced motion
  // and on subsequent internal navigations (sessionStorage). Deliberately no
  // unmount revert: the timeline should finish even under StrictMode remounts,
  // and gsap.from() means the CSS default state is always the visible one.
  useEffect(() => {
    if (entranceStarted.current) return;
    entranceStarted.current = true;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visited = sessionStorage.getItem("vinit-entrance-played") === "1";
    runCinematicEntrance({ skip: visited || reduced });
    sessionStorage.setItem("vinit-entrance-played", "1");
  }, []);

  // Phase 2-I: scroll-driven handoff to Selected Work (GSAP ScrollTrigger).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void (async () => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const gsap = (await import("gsap")).default;
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.to('[data-scroll-group="visuals"]', {
          yPercent: -5,
          scale: 1.035,
          opacity: 0.6,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
        gsap.to('[data-scroll-group="content"]', {
          yPercent: -8,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      });
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <ParallaxContext.Provider value={{ x: parallax.x, y: parallax.y, active }}>
      <section
        ref={heroRef}
        id="home"
        aria-label="Introduction"
        className="relative isolate min-h-[100svh] w-full overflow-hidden"
      >
        <div data-scroll-group="visuals" className="absolute inset-0">
          <HeroBackground />
          <HeroAtmosphere />
          <HeroPortal />
          <HeroSubject />
          <FloatingPanels />
        </div>

        <div
          data-scroll-group="content"
          className="pointer-events-none relative z-30 flex min-h-[100svh] flex-col px-[clamp(1.25rem,4.2vw,4.5rem)] pb-[clamp(1.15rem,2.6vh,2rem)] pt-[46svh] sm:pt-[42svh] md:pt-[40svh] lg:pt-[clamp(5.5rem,14vh,8.5rem)]"
        >
          <HeroIntroduction />
          <div className="pointer-events-auto mt-auto w-full">
            <div className="w-full max-w-[38rem] lg:max-w-[41rem]">
              <HeroMetrics />
              <HeroTechStack />
            </div>
            <HeroControls />
          </div>
        </div>

        {/* Cinematic fade-to-canvas — the hero environment dissolves into
            the editorial homepage below without reproduction or clutter. */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-[clamp(7rem,16vh,11rem)]"
          style={{
            background: "linear-gradient(180deg, transparent 0%, var(--canvas) 78%, var(--canvas) 100%)",
          }}
          aria-hidden="true"
        />
      </section>
    </ParallaxContext.Provider>
  );
}

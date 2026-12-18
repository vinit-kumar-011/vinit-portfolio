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
  const copyRef = useRef<HTMLDivElement>(null);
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

  // Keep the phone illustration below the actual rendered copy block, including
  // when text wraps at narrow widths or browser zoom. Desktop art placement is
  // unaffected by this mobile-only measurement.
  useEffect(() => {
    const hero = heroRef.current;
    const copy = copyRef.current;
    if (!hero || !copy) return;

    const measureCopy = () => {
      if (window.innerWidth >= 1024) {
        hero.style.removeProperty("--hero-copy-bottom");
        return;
      }
      const heroTop = hero.getBoundingClientRect().top;
      const copyBottom = copy.getBoundingClientRect().bottom - heroTop;
      hero.style.setProperty("--hero-copy-bottom", `${Math.ceil(copyBottom)}px`);
    };

    measureCopy();
    const observer = new ResizeObserver(measureCopy);
    observer.observe(copy);
    window.addEventListener("resize", measureCopy, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureCopy);
      hero.style.removeProperty("--hero-copy-bottom");
    };
  }, []);

  // Phase 2-I: scroll-driven handoff to Selected Work (GSAP ScrollTrigger).
  // The scroll plugin is not needed for the first viewport. Load it on the
  // first meaningful scroll (or immediately for restored/anchor navigation)
  // so its code and registration work do not compete with the hero's LCP.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let started = false;
    let ctx: { revert: () => void } | undefined;

    const initialize = () => {
      if (started || cancelled) return;
      started = true;
      void (async () => {
        const [{ ScrollTrigger }, gsapModule] = await Promise.all([
          import("gsap/ScrollTrigger"),
          import("gsap"),
        ]);
        if (cancelled) return;
        const gsap = gsapModule.default;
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
    };

    const onScroll = () => {
      if (window.scrollY <= 24) return;
      window.removeEventListener("scroll", onScroll);
      initialize();
    };

    if (window.scrollY > 24) initialize();
    else window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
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
          className="pointer-events-none relative z-30 flex min-h-[100svh] flex-col px-[clamp(1.25rem,4.2vw,4.5rem)] pb-[clamp(1.15rem,2.6vh,2rem)] pt-[5.5rem] sm:pt-24 md:pt-28 lg:pt-[clamp(6.5rem,13vh,8.5rem)]"
        >
          <div ref={copyRef} data-hero-copy className="w-full max-w-[42rem]">
            <HeroIntroduction />
          </div>
          <div className="pointer-events-auto mt-8 w-full lg:mt-auto">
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

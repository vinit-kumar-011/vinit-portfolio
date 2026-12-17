"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";

const emptySubscribe = () => () => {};

/**
 * Hydration-safe "client armed" flag: the first client render uses the
 * server snapshot (false), matching SSR output exactly; the flip to true
 * happens after hydration as a normal state update.
 */
function useArmed() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

/**
 * Viewport-reveal state with a safety net.
 *
 * The IntersectionObserver is the primary mechanism. If it never reports —
 * unsupported browser, a broken observer, an unusual embedding — a geometric
 * fallback arms shortly after mount and re-checks on scroll and resize, so
 * content that is actually on screen can never stay invisible forever.
 */
function useReveal<T extends HTMLElement>(ref: RefObject<T | null>) {
  const [shown, setShown] = useState(false);
  // Rendered during render (not in an effect) so it stays hydration-safe: the
  // `armed` gate keeps the server and first client paint identical, and an
  // unsupported observer simply means the content is never hidden.
  const canObserve = typeof IntersectionObserver !== "undefined";

  useEffect(() => {
    if (!canObserve) return;
    const element = ref.current;
    if (!element) return;

    let check: (() => void) | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    observer.observe(element);

    // Only arm the fallback when the observer has not done its job quickly.
    const timer = window.setTimeout(() => {
      check = () => {
        const rect = element.getBoundingClientRect();
        const viewport = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top < viewport * 0.92 && rect.bottom > viewport * 0.08) setShown(true);
      };
      check();
      window.addEventListener("scroll", check, { passive: true });
      window.addEventListener("resize", check);
    }, 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      if (check) {
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
      }
    };
  }, [ref, canObserve]);

  return shown || !canObserve;
}

/**
 * One-shot viewport reveal. Rendering is hydration-deterministic: server and
 * first client paint show the content at rest (visible, no hidden inline
 * styles), and the reveal animation arms only after hydration. Content
 * therefore stays visible even if JavaScript never runs; reduced motion
 * swaps the reveal for an instant state change; and the geometric fallback
 * guarantees nothing stays hidden if the observer fails.
 */
export function SectionReveal({
  children,
  delay = 0,
  y = 26,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useReveal(ref);
  const armed = useArmed();
  const reduced = useReducedMotion();
  const hidden = armed && !shown;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? y : 0 }}
      transition={{
        duration: hidden ? 0 : reduced ? 0 : 0.75,
        delay: hidden ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/** Masked single-line reveal for section headlines. */
export function MaskLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  // Observe the mask wrapper (the translated inner span is clipped outside
  // the mask box, so observing it would never register an intersection).
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useReveal(ref);
  const armed = useArmed();
  const reduced = useReducedMotion();
  const hidden = armed && !shown;

  return (
    <span ref={ref} className="mask-line">
      <motion.span
        className="mask-inner"
        initial={false}
        animate={{ y: hidden ? "112%" : "0%" }}
        transition={{
          duration: hidden ? 0 : reduced ? 0 : 0.85,
          delay: hidden ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

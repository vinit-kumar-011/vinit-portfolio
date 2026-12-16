"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Hero activity gate (Phase 3): ambient animations pause when the hero leaves
 * the viewport or the browser tab is hidden.
 */
export function useHeroActivity(ref: RefObject<HTMLElement | null>): boolean {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let inView = true;
    let tabVisible = !document.hidden;
    const update = () => setActive(inView && tabVisible);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.02 },
    );
    observer.observe(el);

    const onVisibility = () => {
      tabVisible = !document.hidden;
      update();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ref]);

  return active;
}

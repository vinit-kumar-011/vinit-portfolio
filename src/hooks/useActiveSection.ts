"use client";

import { useEffect, useState } from "react";
import { pageSections } from "@/config/navigation";

/**
 * Lightweight scroll-spy over the sections that are actually rendered on the
 * page. Drives both the navbar indicator and the hero progress display.
 */
export function useActiveSection(): string {
  const [active, setActive] = useState(pageSections[0]?.id ?? "home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    for (const section of pageSections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

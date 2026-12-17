"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const MotionStudio = dynamic(
  () => import("@/components/lab/MotionStudio").then((module) => module.MotionStudio),
  {
    loading: () => <div className="min-h-[680px] animate-pulse rounded-3xl border border-border/70 bg-card/50" aria-label="Loading Motion Engineering Studio" />,
  },
);

export function LabMotionStudio() {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    if (!("IntersectionObserver" in window)) {
      const fallback = setTimeout(() => setShouldLoad(true), 0);
      return () => clearTimeout(fallback);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "480px 0px" },
    );
    observer.observe(anchor);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={anchorRef} id="motion-studio" aria-busy={!shouldLoad}>
      {shouldLoad ? (
        <MotionStudio />
      ) : (
        <section aria-labelledby="motion-studio-teaser" className="grid min-h-[360px] gap-5 rounded-3xl border border-border/70 bg-card/60 p-6 sm:grid-cols-[0.9fr_1.1fr] sm:items-center sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Motion Engineering Studio</p>
            <h2 id="motion-studio-teaser" className="mt-3 text-2xl font-semibold tracking-tight">Tune the motion. Inspect the code.</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">Adjust spring physics or tween timing, then compare the live transition with a fixed, copyable React example.</p>
            <p className="mt-4 text-xs text-muted-foreground">The interactive studio loads as you approach it.</p>
          </div>
          <div aria-hidden="true" className="relative flex min-h-48 items-center justify-center overflow-hidden rounded-2xl border border-border/70 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.11),transparent_70%)]">
            <div className="absolute h-24 w-40 -translate-x-3 -translate-y-2 rotate-[-7deg] rounded-2xl border border-primary/15 bg-background/70" />
            <div className="absolute h-24 w-40 translate-x-2 translate-y-2 rotate-[5deg] rounded-2xl border border-primary/25 bg-background shadow-xl shadow-primary/10" />
            <span className="relative translate-y-8 text-xs font-semibold text-primary">Motion Studio preview</span>
          </div>
        </section>
      )}
    </div>
  );
}

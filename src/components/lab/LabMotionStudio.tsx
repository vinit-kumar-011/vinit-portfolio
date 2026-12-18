"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const studioBorder = { borderColor: "var(--editorial-border)" };
const studioSurface = { backgroundColor: "var(--surface)" };

const MotionStudio = dynamic(
  () => import("@/components/lab/MotionStudio").then((module) => module.MotionStudio),
  {
    loading: () => <div className="min-h-[680px] animate-pulse rounded-3xl border" style={{ ...studioBorder, backgroundColor: "color-mix(in srgb, var(--surface) 70%, transparent)" }} aria-label="Loading Motion Engineering Studio" />,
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
        <section aria-labelledby="motion-studio-teaser" className="grid min-h-[360px] gap-5 rounded-3xl border p-6 sm:grid-cols-[0.9fr_1.1fr] sm:items-center sm:p-8" style={{ ...studioBorder, backgroundColor: "color-mix(in srgb, var(--surface) 78%, transparent)" }}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-flame">Motion Engineering Studio</p>
            <h2 id="motion-studio-teaser" className="mt-3 text-2xl font-semibold tracking-tight text-ink">Tune the motion. Inspect the code.</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-ink-muted">Adjust spring physics or tween timing, then compare the live transition with a fixed, copyable React example.</p>
            <p className="mt-4 text-xs text-ink-muted">The interactive studio loads as you approach it.</p>
          </div>
          <div aria-hidden="true" className="relative flex min-h-48 items-center justify-center overflow-hidden rounded-2xl border" style={{ ...studioBorder, backgroundImage: "radial-gradient(ellipse at center, color-mix(in srgb, var(--flame) 11%, transparent), transparent 70%)" }}>
            <div className="absolute h-24 w-40 -translate-x-3 -translate-y-2 rotate-[-7deg] rounded-2xl border" style={{ ...studioBorder, backgroundColor: "color-mix(in srgb, var(--surface) 80%, transparent)" }} />
            <div className="absolute h-24 w-40 translate-x-2 translate-y-2 rotate-[5deg] rounded-2xl border shadow-xl" style={{ ...studioBorder, ...studioSurface, boxShadow: "0 16px 32px -22px color-mix(in srgb, var(--text-primary) 45%, transparent)" }} />
            <span className="relative z-10 translate-y-8 text-xs font-semibold text-flame">Motion Studio preview</span>
          </div>
        </section>
      )}
    </div>
  );
}

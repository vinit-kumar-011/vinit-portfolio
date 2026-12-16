"use client";

import type { ReactNode } from "react";
import type { Project } from "@/data/projects";

/**
 * Premium browser-window presentation for a project preview card.
 * Visual only — all transforms are owned by the surrounding stack layers.
 * The domain illustration is clearly labelled as an illustrative preview.
 */
export function ProjectShowcaseCard({
  project,
  preview,
  dimmed = false,
}: {
  project: Project;
  preview: ReactNode;
  dimmed?: boolean;
}) {
  const accent =
    project.accent === "emerald"
      ? "var(--accent-emerald)"
      : project.accent === "ice"
        ? "var(--accent-ice)"
        : "var(--lavender)";

  return (
    <div
      className="editorial-card-strong overflow-hidden"
      style={{
        opacity: dimmed ? 0.92 : 1,
        transition: "opacity 0.5s ease",
      }}
      aria-hidden="true"
    >
      {/* Browser chrome */}
      <div
        className="flex items-center gap-2 border-b px-3.5 py-2.5"
        style={{
          borderColor: "var(--editorial-border)",
          background: "var(--editorial-fill)",
        }}
      >
        <span className="flex gap-1.5">
          <span className="h-[9px] w-[9px] rounded-full bg-white/18" />
          <span className="h-[9px] w-[9px] rounded-full bg-white/18" />
          <span className="h-[9px] w-[9px] rounded-full bg-white/18" />
        </span>
        <span
          className="ml-1 flex min-w-0 flex-1 items-center gap-1.5 rounded-full px-2.5 py-[0.28rem]"
          style={{ background: "var(--editorial-fill)" }}
        >
          <span className="h-[0.42rem] w-[0.42rem] shrink-0 rounded-full" style={{ background: accent }} />
          <span className="truncate font-mono text-[0.625rem] text-ink-muted">
            {project.name.toLowerCase()} · conceptual preview
          </span>
        </span>
      </div>

      {/* Illustrative domain preview */}
      <div
        className="relative px-4 pb-4 pt-3.5"
        style={{
          background: `radial-gradient(120% 90% at 80% 0%, color-mix(in srgb, ${accent} 7%, transparent) 0%, transparent 60%)`,
        }}
      >
        <div className="flex h-[9.4rem] items-center justify-center overflow-hidden">
          <div className="w-[78%] scale-[1.26]">{preview}</div>
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <span
            className="rounded-full px-2 py-[0.22rem] text-[0.5625rem] font-semibold uppercase tracking-[0.16em]"
            style={{
              background: `color-mix(in srgb, ${accent} 14%, transparent)`,
              color: accent,
            }}
          >
            Illustrative preview
          </span>
          <span className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-ink-muted">
            {project.category}
          </span>
        </div>
      </div>
    </div>
  );
}

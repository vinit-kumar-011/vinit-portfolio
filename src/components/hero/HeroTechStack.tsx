"use client";

import { useEffect, useRef, useState } from "react";
import { BrainCircuit, Database, Plus } from "lucide-react";
import {
  siJavascript,
  siNextdotjs,
  siPython,
  siReact,
  siTypescript,
} from "simple-icons";
import { extendedSkills, heroStack, type SkillItem } from "@/data/skills";

const brandIcons = {
  react: { path: siReact.path, fill: "#61DAFB" },
  nextjs: { path: siNextdotjs.path, fill: "var(--text-primary)" },
  typescript: { path: siTypescript.path, fill: "#4F93DE" },
  javascript: { path: siJavascript.path, fill: "#E5C233" },
  python: { path: siPython.path, fill: "#4E9BD1" },
} as const;

function StackIcon({ item }: { item: SkillItem }) {
  if (item.icon === "database") {
    return <Database className="h-[1.05rem] w-[1.05rem] text-ink-soft" strokeWidth={1.7} />;
  }
  if (item.icon === "ml") {
    return <BrainCircuit className="h-[1.05rem] w-[1.05rem] text-lavender" strokeWidth={1.7} />;
  }
  const brand = brandIcons[item.icon];
  return (
    <svg viewBox="0 0 24 24" className="h-[1.05rem] w-[1.05rem]" aria-hidden="true">
      <path d={brand.path} fill={brand.fill} />
    </svg>
  );
}

/**
 * Technical stack strip beneath the hero metrics. Small icon tiles with thin
 * borders; the "+ more" control reveals the complete confirmed skills list.
 */
export function HeroTechStack() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div data-entrance="stack" className="mt-[2.5rem]">
      <div className="flex items-center gap-3.5">
        <p className="text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-ink-muted">
          Tech Stack
        </p>
        <span
          className="h-px flex-1"
          style={{
            background: "linear-gradient(90deg, var(--divider), transparent)",
          }}
          aria-hidden="true"
        />
      </div>

      <div className="mt-[0.95rem] flex flex-wrap items-center gap-2.5">
        {heroStack.map((item) => (
          <span
            key={item.id}
            title={item.label}
            className="glass-tile h-10 w-10"
            role="img"
            aria-label={item.label}
          >
            <StackIcon item={item} />
          </span>
        ))}

        <div ref={wrapRef} className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="glass-tile h-10 gap-1.5 px-3.5 text-[0.78rem] font-medium text-ink-soft hover:text-ink"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            more
          </button>

          {open && (
            <div className="glass-panel absolute bottom-[calc(100%+0.65rem)] left-0 z-40 w-[15.5rem] p-4">
              {extendedSkills.map((group) => (
                <div key={group.group} className="mb-3 last:mb-0">
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                    {group.group}
                  </p>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink-soft">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

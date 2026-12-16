import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PanelAccent = "lavender" | "flame" | "violet" | "emerald" | "ice";
export type PanelDepth = "far" | "mid" | "near";

type FloatingProjectPanelProps = {
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
  accent?: PanelAccent;
  depth?: PanelDepth;
  children: ReactNode;
  className?: string;
};

const depthClass: Record<PanelDepth, string> = {
  far: "panel-depth-far",
  mid: "",
  near: "panel-depth-near",
};

/**
 * Shared translucent glass surface for the hero's floating software panels.
 * Purely visual: positioning, entrance, parallax, ambient float and hover
 * transforms are owned by the surrounding PanelLayer so Motion and GSAP never
 * compete for this element's transform. Depth tiers separate near and distant
 * panels so the composition reads as physically suspended glass.
 */
export function FloatingProjectPanel({
  title,
  subtitle,
  icon,
  accent = "flame",
  depth = "mid",
  children,
  className,
}: FloatingProjectPanelProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "glass-panel panel-edge",
        `panel-accent-${accent}`,
        depthClass[depth],
        className,
      )}
    >
      {(title || subtitle) && (
        <div className="flex items-center gap-2 px-2.5 pb-1.5 pt-2.5 sm:gap-2.5 sm:px-4 sm:pt-3">
          {icon && (
            <span
              className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-[7px] sm:flex sm:h-7 sm:w-7 sm:rounded-[8px]"
              style={{
                background: "color-mix(in srgb, var(--panel-accent, var(--flame)) 24%, transparent)",
                border: "1px solid color-mix(in srgb, var(--panel-accent, var(--flame)) 42%, transparent)",
              }}
            >
              {icon}
            </span>
          )}
          <div className="min-w-0">
            {title && (
              <p className="break-words text-[0.66rem] font-semibold leading-tight text-ink sm:text-[0.8125rem]">
                {title}
              </p>
            )}
            {subtitle && (
              <p className="mt-0.5 hidden text-[0.595rem] leading-snug text-ink-muted [overflow-wrap:anywhere] sm:block sm:text-[0.625rem]">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}
      <div className="px-3.5 pb-3.5">{children}</div>
    </div>
  );
}

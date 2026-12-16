import { cn } from "@/lib/utils";

type FloatingCodePanelProps = {
  className?: string;
};

const tokens = {
  kw: "text-[var(--lavender)]",
  str: "text-[var(--success)]",
  comp: "text-[var(--flame)]",
  punct: "text-ink-muted",
};

/**
 * Layer 5 (technical) — a small code editor panel showing an authentic
 * snippet composition from the BriefReady project. Decorative and inert;
 * all transforms are owned by the surrounding PanelLayer.
 */
export function FloatingCodePanel({ className }: FloatingCodePanelProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "glass-panel panel-edge panel-accent-lavender panel-depth-far overflow-hidden",
        className,
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-white/[0.08] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-[7px] w-[7px] rounded-full bg-[#ff5f57]" />
          <span className="h-[7px] w-[7px] rounded-full bg-[#febc2e]" />
          <span className="h-[7px] w-[7px] rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-1 rounded-[5px] bg-white/[0.06] px-2 py-[0.2rem] font-mono text-[0.5625rem] text-ink-soft">
          briefready.tsx
        </span>
      </div>

      {/* Code */}
      <pre className="overflow-hidden px-3 py-2.5 font-mono text-[0.5625rem] leading-[1.75]">
        <code>
          <span className="flex">
            <span className="w-5 shrink-0 select-none text-right text-ink-muted/60">1</span>
            <span className="pl-3">
              <span className={tokens.kw}>import</span>{" "}
              <span className={tokens.comp}>React</span>{" "}
              <span className={tokens.kw}>from</span>{" "}
              <span className={tokens.str}>&apos;react&apos;</span>
            </span>
          </span>
          <span className="flex">
            <span className="w-5 shrink-0 select-none text-right text-ink-muted/60">2</span>
            <span className="pl-3">
              <span className={tokens.kw}>import</span>{" "}
              <span className={tokens.punct}>{"{"}</span>
              <span className={tokens.comp}> AIAnalyzer </span>
              <span className={tokens.punct}>{"}"}</span>{" "}
              <span className={tokens.kw}>from</span>{" "}
              <span className={tokens.str}>&apos;@/lib/ai&apos;</span>
            </span>
          </span>
          <span className="flex">
            <span className="w-5 shrink-0 select-none text-right text-ink-muted/60">3</span>
            <span className="pl-3" />
          </span>
          <span className="flex">
            <span className="w-5 shrink-0 select-none text-right text-ink-muted/60">4</span>
            <span className="pl-3">
              <span className={tokens.kw}>export default function</span>{" "}
              <span className={tokens.comp}>BriefReady</span>
              <span className={tokens.punct}>()</span>{" "}
              <span className={tokens.punct}>{"{"}</span>
            </span>
          </span>
          <span className="flex">
            <span className="w-5 shrink-0 select-none text-right text-ink-muted/60">5</span>
            <span className="pl-6">
              <span className={tokens.kw}>return</span>{" "}
              <span className={tokens.punct}>&lt;</span>
              <span className={tokens.comp}>ScopeCompiler</span>{" "}
              <span className={tokens.punct}>/&gt;</span>
            </span>
          </span>
          <span className="flex">
            <span className="w-5 shrink-0 select-none text-right text-ink-muted/60">6</span>
            <span className="pl-3">
              <span className={tokens.punct}>{"}"}</span>
            </span>
          </span>
        </code>
      </pre>
    </div>
  );
}

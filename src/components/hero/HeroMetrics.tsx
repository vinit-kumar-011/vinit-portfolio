import { Code2, Trophy } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { personal } from "@/config/personal";
import { featuredProjects } from "@/data/projects";

const metricIcons = {
  code: Code2,
  trophy: Trophy,
  github: GithubIcon,
} as const;

const metricIconColor: Record<string, string> = {
  code: "text-flame",
  trophy: "text-gold",
  github: "text-ink",
};

/**
 * Professional metrics strip. Numerical values must be verifiable — the
 * project count is resolved from the featured project data; entries without
 * verified figures use non-numerical wording (see config/personal.ts).
 * Icons sit in fixed optical boxes so the value baselines align.
 */
export function HeroMetrics() {
  return (
    <div data-entrance="metrics" className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7">
      {personal.metrics.map((metric, i) => {
        const Icon = metricIcons[metric.icon];
        const value =
          metric.value === "auto:projects" ? String(featuredProjects.length) : metric.value;

        return (
          <div key={metric.id} className="flex items-center gap-3">
            {i > 0 && (
              <span
                className="mr-2 hidden h-9 w-px sm:block"
                style={{ background: "var(--divider)" }}
                aria-hidden="true"
              />
            )}
            <span className="flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">
              <Icon
                className={`h-[1.05rem] w-[1.05rem] ${metricIconColor[metric.icon]}`}
                strokeWidth={1.9}
              />
            </span>
            <div>
              <p className="text-[1.28rem] font-bold leading-none text-ink">{value}</p>
              <p className="mt-[0.38rem] text-[0.715rem] leading-none text-ink-soft">
                {metric.label}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

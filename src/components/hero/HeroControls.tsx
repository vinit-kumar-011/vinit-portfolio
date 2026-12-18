"use client";

import { ChevronDown } from "lucide-react";
import { GithubIcon, LinkedinIcon, MailIcon, YoutubeIcon } from "@/components/ui/icons";
import { personal } from "@/config/personal";
import { pageSections } from "@/config/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";

const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  youtube: YoutubeIcon,
  mail: MailIcon,
} as const;

/**
 * Bottom hero controls — verified social links, the scroll indicator and the
 * section progress display. The progress indicator reads the real homepage
 * section registry (config/navigation.ts): "01 — 02" for the two sections
 * actually rendered (hero + selected work).
 */
export function HeroControls() {
  const active = useActiveSection();
  const total = String(pageSections.length).padStart(2, "0");
  const activeIndex = Math.max(0, pageSections.findIndex((s) => s.id === active));

  return (
    <div data-entrance="controls" className="mt-[3.15rem] flex items-end justify-between gap-6">
      {/* Verified social links */}
      <div className="flex items-center gap-2.5">
        {personal.socials.map((social) => {
          const Icon = socialIcons[social.icon];
          return (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="glass-tile h-10 w-10 text-ink-soft hover:text-ink"
            >
              <Icon className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.8} />
            </a>
          );
        })}
      </div>

      {/* Scroll indicator */}
      <a
        href="#work"
        className="group hidden flex-col items-center gap-1 text-ink transition-colors hover:text-flame sm:flex"
      >
        <span className="text-[0.75rem] font-medium tracking-[0.06em]">Scroll</span>
        <span
          className="flex h-[32px] w-[21px] items-start justify-center rounded-full border pt-[7px]"
          style={{ borderColor: "color-mix(in srgb, var(--text-primary) 62%, transparent)" }}
          aria-hidden="true"
        >
          <span className="scroll-nudge h-[6px] w-[6px] rounded-full bg-current" />
        </span>
        <ChevronDown className="h-3.5 w-3.5 scroll-nudge" aria-hidden="true" />
      </a>

      {/* Section progress — reflects the sections actually rendered */}
      <div
        className="flex items-center gap-2.5 font-mono text-[0.6875rem]"
        aria-label={`Section ${activeIndex + 1} of ${pageSections.length}`}
      >
        <span className="font-medium text-ink">
          {pageSections[activeIndex]?.index ?? "01"}
        </span>
        <span className="h-px w-5" style={{ background: "var(--divider)" }} aria-hidden="true" />
        <span className="text-ink-muted">{total}</span>
        <span className="ml-1.5 hidden items-center gap-1.5 sm:flex" aria-hidden="true">
          {pageSections.map((section, i) => (
            <span
              key={section.id}
              className={
                i === activeIndex
                  ? "block h-[3px] w-[1.45rem] rounded-full bg-flame"
                  : "block h-[2px] w-[0.95rem] rounded-full"
              }
              style={i === activeIndex ? undefined : { background: "var(--divider)" }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

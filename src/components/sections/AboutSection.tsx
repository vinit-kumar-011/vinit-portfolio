"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/config/personal";
import { SectionReveal } from "@/components/motion/SectionReveal";

/**
 * Section 03 — About Me. Typography-led editorial composition (no portrait
 * photo) with an abstract technical illustration. All copy is configurable
 * via config/personal.ts and claims nothing beyond verified background.
 */
export function AboutSection() {
  const { about } = personal;

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,58fr)_minmax(0,42fr)] lg:gap-16">
      <div>
        <SectionReveal>
          <p className="eyebrow">04 / ABOUT ME &amp; SKILLS</p>
        </SectionReveal>
        <h2 className="mt-4 text-[clamp(2.55rem,5.2vw,4.15rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
          <span className="mask-line">
            <span className="mask-inner">
              {about.headingLineA}{" "}
              <em className="font-serif font-normal italic text-flame">{about.headingLineB}</em>
            </span>
          </span>
        </h2>

        <SectionReveal delay={0.12}>
          <p className="mt-6 max-w-[36rem] text-[clamp(1.05rem,1.6vw,1.25rem)] leading-relaxed text-ink">
            {about.intro}
          </p>
          <p className="mt-4 max-w-[36rem] text-[0.9375rem] leading-[1.75] text-ink-soft">{about.body}</p>
        </SectionReveal>

        <SectionReveal delay={0.18}>
          <div className="mt-8 border-l pl-5" style={{ borderColor: "var(--divider)" }}>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Current focus
            </p>
            <ul className="mt-3 space-y-2">
              {about.focus.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                  <span className="mt-[0.52rem] h-1 w-1 shrink-0 rounded-full bg-flame" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </div>

      <div className="lg:pt-10">
        {/* Abstract technical illustration — decorative */}
        <SectionReveal delay={0.14}>
          <div className="editorial-card relative overflow-hidden p-7">
            <svg viewBox="0 0 320 300" className="w-full" role="img" aria-label="Abstract technical illustration of connected systems and data structures">
              <title>Abstract technical illustration</title>
              {/* Grid lattice */}
              {Array.from({ length: 7 }).map((_, r) =>
                Array.from({ length: 7 }).map((_, c) => (
                  <circle key={`${r}-${c}`} cx={24 + c * 46} cy={24 + r * 44} r="1.2" fill="var(--divider)" />
                )),
              )}
              {/* Connection paths */}
              <path d="M24 240 C 90 180, 120 120, 298 24" fill="none" stroke="var(--flame)" strokeWidth="1.2" opacity="0.5" strokeDasharray="5 4" />
              <path d="M24 240 C 120 230, 190 190, 274 112" fill="none" stroke="var(--lavender)" strokeWidth="1.2" opacity="0.55" />
              <path d="M70 284 C 140 260, 180 250, 298 156" fill="none" stroke="var(--accent-ice)" strokeWidth="1.1" opacity="0.4" strokeDasharray="3 5" />
              {/* Nodes */}
              <circle cx="24" cy="240" r="5" fill="none" stroke="var(--flame)" strokeWidth="1.6" />
              <circle cx="160" cy="160" r="7" fill="none" stroke="var(--lavender)" strokeWidth="1.6" />
              <circle cx="298" cy="24" r="5" fill="var(--flame)" opacity="0.8" />
              <rect x="258" y="96" width="22" height="22" rx="6" fill="none" stroke="var(--accent-ice)" strokeWidth="1.4" transform="rotate(18 269 107)" />
              <rect x="58" y="272" width="18" height="18" rx="5" fill="none" stroke="var(--lavender)" strokeWidth="1.3" transform="rotate(-12 67 281)" />
              {/* Small brackets */}
              <path d="M120 60 h22 M131 49 v22" stroke="var(--divider)" strokeWidth="1.4" />
              <path d="M210 210 h22 M221 199 v22" stroke="var(--divider)" strokeWidth="1.4" />
            </svg>
            <p className="mt-3 font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-ink-muted">
              Decorative illustration · learning in systems
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.22}>
          <div className="mt-6 space-y-6">
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Engineering decision
              </p>
              <p className="mt-2 text-[0.9375rem] leading-[1.7] text-ink-soft">{about.engineeringDecision}</p>
            </div>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Team leadership lesson
              </p>
              <p className="mt-2 text-[0.9375rem] leading-[1.7] text-ink-soft">{about.leadershipLesson}</p>
            </div>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Currently learning
              </p>
              <p className="mt-2 text-[0.9375rem] leading-[1.7] text-ink-soft">{about.learningDirection}</p>
            </div>
            <Link href="/about" className="inline-flex min-h-11 items-center gap-2 pt-1 text-sm font-semibold text-flame transition-opacity hover:opacity-75">
              More about me <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}

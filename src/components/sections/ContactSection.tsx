"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EmailActions } from "@/components/contact/EmailActions";
import { personal } from "@/config/personal";
import { SectionReveal } from "@/components/motion/SectionReveal";

/**
 * Section 07 — Get in Touch. Cinematic closing scene with large editorial
 * type. Confirmed channels come from the centralized personal registry. No
 * contact form or fabricated submission flow is used.
 */
export function ContactSection() {
  const github = personal.socials.find((s) => s.id === "github");
  const linkedin = personal.socials.find((s) => s.id === "linkedin");

  return (
    <div className="relative">
      <SectionReveal>
        <p className="eyebrow">07 / GET IN TOUCH</p>
      </SectionReveal>

      <h2 className="mt-5 text-[clamp(2.9rem,7.4vw,5.6rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ink">
        <span className="mask-line block">
          <SectionReveal y={30}>
            <span className="mask-inner block">Let&apos;s build</span>
          </SectionReveal>
        </span>
        <span className="mask-line block">
          <SectionReveal y={30} delay={0.1}>
            <span className="mask-inner block">
              <em className="font-serif font-normal italic text-flame">something meaningful.</em>
            </span>
          </SectionReveal>
        </span>
      </h2>

      <SectionReveal delay={0.22}>
        <p className="mt-8 max-w-[38rem] text-[clamp(1.05rem,1.7vw,1.3rem)] leading-relaxed text-ink-soft">
          {personal.contactIntro}
        </p>
      </SectionReveal>

      <SectionReveal delay={0.3}>
        <div className="mt-10 flex flex-wrap items-center gap-3.5">
          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[0.9375rem] font-semibold shadow-[0_18px_38px_-16px_rgba(255,161,92,0.5)] transition-transform duration-300 hover:-translate-y-0.5"
              style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}
            >
              <svg viewBox="0 0 16 16" className="h-[1.05rem] w-[1.05rem]" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
                />
              </svg>
              Connect on GitHub
            </a>
          )}
          <a
            href={personal.resumeUrl}
            className="inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-flame hover:text-flame"
            style={{ borderColor: "color-mix(in srgb, var(--text-primary) 26%, transparent)" }}
          >
            Résumé
            {personal.resumeIsPlaceholder && (
              <span
                className="rounded-full px-2 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-[0.14em]"
                style={{ background: "var(--editorial-fill)", color: "var(--text-secondary)" }}
              >
                Document coming soon
              </span>
            )}
          </a>
        </div>
      </SectionReveal>

      <SectionReveal delay={0.4}>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 border-t pt-6" style={{ borderColor: "var(--divider)" }}>
          <EmailActions compact />
          {linkedin && (
            <a href={linkedin.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-flame">
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-flame">
            Contact details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </SectionReveal>
    </div>
  );
}

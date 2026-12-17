"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { homepageSectionHref, navLinks, pageSections } from "@/config/navigation";
import { personal } from "@/config/personal";
import { ThemeToggle } from "@/components/navigation/ThemeToggle";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/ui/icons";

const emptySubscribe = () => () => {};

/**
 * Global footer — not an independent content section. Wordmark, brand
 * statement, functional homepage navigation (with Expertise + GitHub),
 * verified social links, appearance controls, back-to-top and dynamic
 * copyright year. No dead links, no generic claims.
 */
export function Footer() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => String(new Date().getFullYear()),
    () => String(new Date().getFullYear()),
  );

  return (
    <footer
      className="relative border-t px-6 pb-14 pt-16 sm:px-10 lg:px-16"
      style={{ borderColor: "var(--divider)" }}
    >
      <div className="mx-auto grid w-full max-w-[76rem] gap-12 md:grid-cols-[minmax(0,30fr)_minmax(0,70fr)]">
        <div>
          <p className="text-[2.45rem] font-bold leading-none tracking-[-0.04em]">
            {personal.wordmark.split("").map((char: string, i: number) => (
              <span
                key={i}
                style={{
                  color: char === "." ? "var(--grad-flame)" : "var(--text-primary)",
                  WebkitTextFillColor: char === "." ? "transparent" : undefined,
                  WebkitBackgroundClip: char === "." ? "text" : undefined,
                  backgroundClip: char === "." ? "text" : undefined,
                  backgroundImage: char === "." ? "var(--grad-flame)" : undefined,
                }}
              >
                {char}
              </span>
            ))}
          </p>
          <p className="mt-4 max-w-[22rem] text-[0.875rem] leading-relaxed text-ink-soft">
            {personal.brandStatement}
          </p>
          <div className="mt-6 flex items-center gap-3">
            {personal.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.icon === "mail" ? undefined : "_blank"}
                rel={social.icon === "mail" ? undefined : "noopener noreferrer"}
                aria-label={social.icon === "mail" ? `Email ${personal.name}` : `Open ${personal.name} ${social.label} profile`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-flame hover:text-flame"
                style={{ borderColor: "var(--editorial-border)" }}
              >
                {social.icon === "github" ? (
                  <GithubIcon className="h-[1.05rem] w-[1.05rem]" />
                ) : social.icon === "linkedin" ? (
                  <LinkedinIcon className="h-[1.05rem] w-[1.05rem]" />
                ) : (
                  <MailIcon className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
                )}
              </a>
            ))}
            <ThemeToggle />
          </div>
        </div>

        <nav aria-label="Footer navigation" className="grid gap-10 sm:grid-cols-2">
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">
              Homepage
            </p>
            <ul className="mt-4 space-y-2.5">
              {pageSections.map((section) => (
                <li key={section.id}>
                  <Link
                    href={homepageSectionHref(section.id)}
                    className="text-[0.875rem] text-ink-soft transition-colors hover:text-flame"
                  >
                    {section.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">
              More
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks
                .filter((link) => link.enabled && !link.href.includes("#") && link.href !== "/")
                .map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[0.875rem] text-ink-soft transition-colors hover:text-flame">
                      {link.label}
                    </Link>
                  </li>
                ))}
              {navLinks.filter((link) => !link.enabled).map((link) => (
                <li key={link.label}>
                  <span className="text-[0.875rem] text-ink-muted" aria-disabled="true">
                    {link.label} <span className="text-[0.6875rem] uppercase tracking-[0.12em]">(soon)</span>
                  </span>
                </li>
              ))}
              <li>
                <Link
                  href={personal.resumeUrl}
                  className="text-[0.875rem] text-ink-soft transition-colors hover:text-flame"
                  title="Placeholder résumé page — the document itself is not available yet"
                >
                  Résumé{" "}
                  <span className="text-[0.6875rem] uppercase tracking-[0.12em] text-ink-muted">
                    (coming soon)
                  </span>
                </Link>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => {
                const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
              }}
              className="mt-8 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-ink-soft transition-colors hover:text-flame"
              aria-label="Back to top"
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                <path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </svg>
              Back to top
            </button>
          </div>
        </nav>
      </div>

      <div className="mx-auto mt-14 flex w-full max-w-[76rem] flex-wrap items-center justify-between gap-3 border-t pt-6" style={{ borderColor: "var(--divider)" }}>
        <p className="text-[0.75rem] text-ink-muted">
          © <span suppressHydrationWarning>{year}</span> {personal.wordmark} — built with Next.js,
          Motion &amp; GSAP.
        </p>
        <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-ink-muted">
          {personal.location}
        </p>
      </div>
    </footer>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { navLinks, pageSections } from "@/config/navigation";
import { personal } from "@/config/personal";
import { ThemeToggle } from "@/components/navigation/ThemeToggle";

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
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${personal.wordmark} ${social.label} profile`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-flame hover:text-flame"
                style={{ borderColor: "var(--editorial-border)" }}
              >
                {social.icon === "github" ? (
                  <svg viewBox="0 0 16 16" className="h-[1.05rem] w-[1.05rem]" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 16 16" className="h-[1.05rem] w-[1.05rem]" aria-hidden="true">
                    <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  </svg>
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
                  <a
                    href={`#${section.id}`}
                    className="text-[0.875rem] text-ink-soft transition-colors hover:text-flame"
                  >
                    {section.label}
                  </a>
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
                .filter((link) => !link.enabled)
                .map((link) => (
                  <li key={link.label}>
                    <span
                      className="text-[0.875rem] text-ink-muted"
                      title="Coming soon — this page is not available yet"
                      aria-disabled="true"
                    >
                      {link.label}{" "}
                      <span className="text-[0.6875rem] uppercase tracking-[0.12em]">(soon)</span>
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
                window.scrollTo({ top: 0, behavior: "smooth" });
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

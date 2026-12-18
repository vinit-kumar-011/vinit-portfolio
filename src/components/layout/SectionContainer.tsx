import type { ReactNode } from "react";

/**
 * Shared section shell for the homepage sections below the cinematic hero.
 * Generous editorial spacing, consistent max width, restrained atmospheric
 * continuity between sections.
 */
export function SectionContainer({
  id,
  children,
  className = "",
  divider = true,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  /** Soft glow at the section boundary keeps the page atmospheric. */
  divider?: boolean;
}) {
  return (
    <section id={id} className={`relative scroll-mt-24 ${className}`}>
      {divider && (
        <div
          className="section-divider-glow pointer-events-none absolute inset-x-0 top-0 h-24"
          aria-hidden="true"
        />
      )}
      <div className="mx-auto w-full max-w-[76rem] px-6 pb-[clamp(5rem,11vw,8.5rem)] pt-[clamp(4.5rem,10vw,7.5rem)] sm:px-10 lg:px-16">
        {children}
      </div>
    </section>
  );
}

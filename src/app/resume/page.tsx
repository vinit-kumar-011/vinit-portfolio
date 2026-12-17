import type { Metadata } from "next";
import Link from "next/link";
import { siteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: "The résumé document has not yet been supplied.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Résumé · Vinit Kumar",
    description: "The résumé document has not yet been supplied.",
    type: "profile",
    url: `${siteUrl}/resume`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  robots: { index: false, follow: true },
};

/**
 * Placeholder route so the Résumé button in the navigation is functional.
 * Replace with the real résumé document or page once it is supplied, and point
 * `personal.resumeUrl` (config/personal.ts) at it.
 */
export default function ResumePage() {
  return (
    <main id="app-content" className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-ink-muted">
        Résumé
      </p>
      <h1 className="mt-4 max-w-[28rem] text-[clamp(1.9rem,4.5vw,2.8rem)] font-bold leading-tight text-ink">
        The résumé will live here.
      </h1>
      <p className="mt-4 max-w-[26rem] text-[0.95rem] leading-relaxed text-ink-soft">
        This placeholder keeps the navigation functional. Add the résumé document
        and update <code className="font-mono text-flame">resumeUrl</code> in the
        personal configuration when it is ready.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full px-6 py-3 text-[0.9rem] font-semibold"
        style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}
      >
        Back to home
      </Link>
    </main>
  );
}

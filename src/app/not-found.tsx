import Link from "next/link";

/** Honest, slightly playful 404 — never a fabricated page. */
export default function NotFound() {
  return (
    <main id="app-content" className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-ink-muted">
        404 · Not found
      </p>
      <h1 className="mt-4 max-w-[30rem] text-[clamp(2rem,5vw,3.2rem)] font-bold leading-tight text-ink">
        This page took a <em className="font-serif font-normal italic text-flame">wrong turn.</em>
      </h1>
      <p className="mt-4 max-w-[28rem] text-[0.95rem] leading-relaxed text-ink-soft">
        Even the best algorithms lose their way sometimes. The route you asked for does not exist —
        but the homepage, the projects and the Lab all do.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[0.9rem] font-semibold"
        style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}
      >
        Back to home
      </Link>
    </main>
  );
}

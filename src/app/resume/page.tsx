import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { resumeProfile } from "@/data/resume";
import { siteUrl } from "@/config/site";

const description =
  "Vinit Kumar’s résumé: software engineering and frontend internship interests, education, technical skills, and selected project contributions.";

export const metadata: Metadata = {
  title: "Résumé · Software Engineering & Frontend Internships",
  description,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Résumé · Vinit Kumar",
    description,
    type: "profile",
    url: `${siteUrl}/resume`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  robots: process.env.VERCEL_ENV === "preview"
    ? { index: false, follow: false, nocache: true }
    : { index: true, follow: true },
};

/** Fast, server-rendered recruiter view with a print-friendly semantic layout. */
export default function ResumePage() {
  return (
    <main id="app-content" className="resume-page min-h-screen px-5 pb-20 pt-28 sm:px-10 lg:px-16 lg:pt-36">
      <article className="mx-auto w-full max-w-[58rem]">
        <header className="border-b pb-8" style={{ borderColor: "var(--divider)" }}>
          <div className="resume-actions mb-8 flex flex-wrap gap-3">
            <a
              href="/Vinit_Kumar_Resume.pdf"
              download="Vinit_Kumar_Resume.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold shadow-[0_14px_34px_-12px_rgba(255,161,92,0.45)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame"
              style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}
            >
              <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              Download résumé (PDF)
            </a>
            <a
              href="/Vinit_Kumar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold text-ink-soft transition-colors hover:border-flame hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame"
              style={{ borderColor: "var(--editorial-border)" }}
            >
              Open PDF <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-semibold text-ink-soft transition-colors hover:border-flame hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame"
              style={{ borderColor: "var(--editorial-border)" }}
            >
              Contact Vinit
            </Link>
          </div>

          <p className="eyebrow">RÉSUMÉ · {resumeProfile.targetRoles.join(" · ")}</p>
          <h1 className="mt-3 text-[clamp(2.6rem,7vw,5rem)] font-bold leading-[0.98] tracking-[-0.055em] text-ink">
            {resumeProfile.name}
          </h1>
          <p className="mt-4 max-w-[48rem] text-[clamp(1rem,1.7vw,1.2rem)] leading-relaxed text-ink-soft">
            {resumeProfile.summary}
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-muted" aria-label="Public contact links">
            <li>{resumeProfile.location}</li>
            <li><a className="underline decoration-ink-muted/40 underline-offset-4 hover:text-flame" href={`mailto:${resumeProfile.email}`}>{resumeProfile.email}</a></li>
            <li><a className="underline decoration-ink-muted/40 underline-offset-4 hover:text-flame" href={resumeProfile.website}>vinitdev.cv</a></li>
            <li><a className="underline decoration-ink-muted/40 underline-offset-4 hover:text-flame" href={resumeProfile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className="underline decoration-ink-muted/40 underline-offset-4 hover:text-flame" href={resumeProfile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </header>

        <section className="resume-section border-b py-7" aria-labelledby="resume-education">
          <h2 id="resume-education" className="text-xs font-bold uppercase tracking-[0.19em] text-flame">Education</h2>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-base font-semibold text-ink">{resumeProfile.education.institution}</h3>
            <p className="text-sm text-ink-muted">Expected graduation: {resumeProfile.education.expectedGraduation}</p>
          </div>
          <p className="mt-1 text-sm text-ink-soft">{resumeProfile.education.degree}</p>
          <p className="mt-2 text-sm text-ink-soft">
            First-year CGPA: <strong className="font-semibold text-ink">{resumeProfile.education.firstYearCgpa}</strong>
            <span className="text-ink-muted"> (first year only)</span>
          </p>
        </section>

        <section className="resume-section border-b py-7" aria-labelledby="resume-skills">
          <h2 id="resume-skills" className="text-xs font-bold uppercase tracking-[0.19em] text-flame">Technical skills</h2>
          <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {resumeProfile.skills.map((group) => (
              <div key={group.category}>
                <dt className="text-sm font-semibold text-ink">{group.category}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume-section py-7" aria-labelledby="resume-projects">
          <h2 id="resume-projects" className="text-xs font-bold uppercase tracking-[0.19em] text-flame">Selected project contributions</h2>
          <div className="mt-5 space-y-7">
            {resumeProfile.projects.map((project) => (
              <article key={project.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">{project.name}</h3>
                  <p className="text-sm text-ink-muted">{project.date}</p>
                </div>
                <p className="mt-1 text-sm font-medium text-ink-soft">{project.role}</p>
                <p className="mt-1 text-xs text-ink-muted">{project.stack.join(" · ")}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-soft marker:text-flame">
                  {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
                </ul>
                <p className="resume-actions mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  <a href={project.caseStudy} className="text-flame hover:underline">Project details <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" /></a>
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-ink-soft hover:text-flame">Source on GitHub <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" /></a>
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer className="resume-actions mt-8 flex flex-wrap gap-4 border-t pt-5 text-sm" style={{ borderColor: "var(--divider)" }}>
          <Link href="/projects" className="font-semibold text-ink-soft hover:text-flame">Explore all projects</Link>
          <a href={`mailto:${resumeProfile.email}`} className="font-semibold text-ink-soft hover:text-flame">Email Vinit</a>
        </footer>
      </article>
    </main>
  );
}

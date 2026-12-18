import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, BookOpen, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { ProfilePageJsonLd } from "@/components/StructuredData";
import { personal } from "@/config/personal";
import { extendedSkills } from "@/data/skills";
import { resumeProfile } from "@/data/resume";
import { milestones } from "@/data/milestones";
import { siteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Vinit Kumar, a frontend-focused software developer interested in applied AI, accessible interfaces and clear, evidence-backed product decisions.",
  ...(siteUrl ? { alternates: { canonical: "/about" } } : {}),
  openGraph: {
    title: "About · Vinit Kumar",
    description: personal.description,
    type: "profile",
  },
};

export default function AboutPage() {
  const { about } = personal;
  return (
    <main id="app-content" className="min-h-screen px-6 pb-24 pt-28 sm:px-10 lg:px-16 lg:pt-36">
      <article className="mx-auto w-full max-w-[76rem]">
        <ProfilePageJsonLd />
        <header className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">A LITTLE CONTEXT · ABOUT VINIT</p>
            <h1 className="mt-4 max-w-[54rem] text-[clamp(2.6rem,7vw,5.9rem)] font-bold leading-[0.98] tracking-[-0.055em] text-ink">
              Curious by nature.
              <span className="block font-serif font-normal italic text-flame">Technical by choice.</span>
            </h1>
            <p className="mt-6 max-w-[44rem] text-[clamp(1rem,1.6vw,1.2rem)] leading-[1.8] text-ink-soft">{about.intro}</p>
            <p className="mt-4 max-w-[42rem] text-sm leading-[1.85] text-ink-muted">{about.body}</p>
          </div>

          <aside className="editorial-card-strong relative overflow-hidden p-6 sm:p-7" aria-label="Profile details">
            <div className="pointer-events-none absolute -right-12 -top-14 h-48 w-48 rounded-full bg-flame/10 blur-3xl" aria-hidden="true" />
            <p className="eyebrow">CURRENTLY</p>
            <p className="mt-3 text-[1.25rem] font-semibold leading-snug text-ink">{personal.role}</p>
            <dl className="mt-6 space-y-4 border-t pt-5" style={{ borderColor: "var(--editorial-border)" }}>
              <div className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3">
                <dt className="col-span-2 grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  <BookOpen className="h-4 w-4 text-flame" aria-hidden="true" />
                  <span>Education</span>
                </dt>
                <dd className="col-start-2 mt-1 text-sm leading-relaxed text-ink-soft">{resumeProfile.education.institution}<br />{resumeProfile.education.degree}<br />Expected {resumeProfile.education.expectedGraduation}</dd>
              </div>
              <div className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3">
                <dt className="col-span-2 grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  <MapPin className="h-4 w-4 text-flame" aria-hidden="true" />
                  <span>Based in</span>
                </dt>
                <dd className="col-start-2 mt-1 text-sm leading-relaxed text-ink-soft">{personal.location}</dd>
              </div>
            </dl>
          </aside>
        </header>

        <section className="mt-16 grid gap-8 border-t pt-10 lg:mt-20 lg:grid-cols-[minmax(12rem,0.62fr)_minmax(0,1.38fr)] lg:gap-16" style={{ borderColor: "var(--divider)" }} aria-labelledby="about-approach-title">
          <div>
            <p className="eyebrow">HOW I APPROACH THE WORK</p>
            <h2 id="about-approach-title" className="mt-3 text-[clamp(1.7rem,4vw,2.55rem)] font-semibold leading-tight tracking-[-0.04em] text-ink">Understand the system. Respect the evidence.</h2>
          </div>
          <div className="grid gap-7 sm:grid-cols-2">
            <article className="editorial-card p-5 sm:p-6">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.17em] text-flame">01 / Engineering decision</p>
              <p className="mt-4 text-[0.9375rem] leading-[1.8] text-ink-soft">{about.engineeringDecision}</p>
            </article>
            <article className="editorial-card p-5 sm:p-6">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.17em] text-flame">02 / Team leadership</p>
              <p className="mt-4 text-[0.9375rem] leading-[1.8] text-ink-soft">{about.leadershipLesson}</p>
            </article>
            <article className="editorial-card p-5 sm:p-6">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.17em] text-flame">03 / Currently learning</p>
              <p className="mt-4 text-[0.9375rem] leading-[1.8] text-ink-soft">{about.learningDirection}</p>
            </article>
            <article className="editorial-card p-5 sm:p-6">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.17em] text-flame">04 / Collaboration</p>
              <p className="mt-4 text-[0.9375rem] leading-[1.8] text-ink-soft">{about.collaboration}</p>
            </article>
          </div>
        </section>

        <section className="mt-16 border-t pt-10 lg:mt-20" style={{ borderColor: "var(--divider)" }} aria-labelledby="about-focus-title">
          <div className="grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-end">
            <div>
              <p className="eyebrow">CURRENT FOCUS</p>
              <h2 id="about-focus-title" className="mt-3 text-[clamp(1.7rem,4vw,2.55rem)] font-semibold leading-tight tracking-[-0.04em] text-ink">A direction, not a checklist.</h2>
            </div>
            <p className="text-sm leading-[1.8] text-ink-soft">{about.identity}</p>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {about.focus.map((item, index) => (
              <li key={item} className="editorial-card-strong flex min-h-40 flex-col justify-between p-5 sm:p-6">
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-flame">0{index + 1}</span>
                <span className="mt-6 text-[0.9375rem] leading-[1.75] text-ink">{item}</span>
                <ArrowDownRight className="mt-5 h-4 w-4 text-ink-muted" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </section>

        <section id="journey" className="mt-16 scroll-mt-24 border-t pt-10 lg:mt-20" style={{ borderColor: "var(--divider)" }} aria-labelledby="about-journey-title">
          <div className="grid gap-6 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:items-end">
            <div>
              <p className="eyebrow">PROJECT JOURNEY</p>
              <h2 id="about-journey-title" className="mt-3 text-[clamp(1.7rem,4vw,2.55rem)] font-semibold leading-tight tracking-[-0.04em] text-ink">The longer version.</h2>
            </div>
            <p className="text-sm leading-[1.8] text-ink-soft">Selected work in date order, with my stated role and direct public source links.</p>
          </div>
          <ol className="mt-8 space-y-4">
            {milestones.map((milestone) => (
              <li key={milestone.id} className="editorial-card-strong grid gap-4 p-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:p-6">
                <time className="font-mono text-[0.6875rem] uppercase tracking-[0.15em] text-flame">{milestone.date}</time>
                <div>
                  <h3 className="text-base font-semibold text-ink">{milestone.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-ink-muted">{milestone.responsibility}</p>
                  <p className="mt-3 text-sm leading-[1.8] text-ink-soft">{milestone.fullDescription}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                    <Link href={milestone.projectPath} className="inline-flex min-h-10 items-center gap-1.5 text-flame hover:underline">Case study <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                    <a href={milestone.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 text-ink-soft hover:text-flame">Source on GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 grid gap-8 border-t pt-10 lg:mt-20 lg:grid-cols-[minmax(12rem,0.62fr)_minmax(0,1.38fr)] lg:gap-16" style={{ borderColor: "var(--divider)" }} aria-labelledby="about-tools-title">
          <div>
            <p className="eyebrow">TOOLS I’M LEARNING WITH</p>
            <h2 id="about-tools-title" className="mt-3 text-[clamp(1.7rem,4vw,2.55rem)] font-semibold leading-tight tracking-[-0.04em] text-ink">A growing toolkit.</h2>
          </div>
          <div className="space-y-5">
            <p className="max-w-[42rem] text-sm leading-[1.8] text-ink-muted">These technologies are drawn from the existing portfolio’s confirmed skill registry. Specific project stacks are listed separately in each case study.</p>
            <div className="grid gap-5 sm:grid-cols-3">
              {extendedSkills.map((group) => (
                <div key={group.group}>
                  <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">{group.group}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((skill) => <li key={skill} className="skill-chip">{skill}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 border-t pt-10 lg:mt-20" style={{ borderColor: "var(--divider)" }} aria-label="Explore more">
          <div className="editorial-card-strong flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-[40rem]">
              <p className="eyebrow">WHAT’S NEXT</p>
              <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.2rem)] font-semibold tracking-[-0.035em] text-ink">Take a look at the work—or say hello.</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">No résumé claims, dates or affiliations beyond the details listed here.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold" style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}>
                Projects <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold text-ink transition-colors hover:border-flame hover:text-flame" style={{ borderColor: "var(--editorial-border)" }}>
                Contact <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-ink-muted">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 transition-colors hover:text-flame"><GithubIcon className="h-4 w-4" /> GitHub</a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 transition-colors hover:text-flame"><LinkedinIcon className="h-4 w-4" /> LinkedIn</a>
          </div>
        </section>
      </article>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { ProjectArtwork } from "@/components/projects/ProjectArtwork";
import { featuredProjects } from "@/data/projects";
import { siteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore evidence-backed case studies from Vinit Kumar’s software, AI and product engineering work.",
  ...(siteUrl ? { alternates: { canonical: "/projects" } } : {}),
  openGraph: {
    title: "Projects · Vinit Kumar",
    description:
      "Evidence-backed case studies in workforce intelligence, scope engineering and expedition logistics.",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main id="app-content" className="min-h-screen px-6 pb-24 pt-28 sm:px-10 lg:px-16 lg:pt-36">
      <div className="mx-auto w-full max-w-[76rem]">
        <nav aria-label="Breadcrumb" className="mb-9">
          <ol className="flex items-center gap-2 text-sm text-ink-muted">
            <li><Link href="/" className="transition-colors hover:text-flame">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
            <li aria-current="page" className="text-ink">Projects</li>
          </ol>
        </nav>

        <header className="max-w-[52rem]">
          <p className="eyebrow">PROJECT INDEX · 01—03</p>
          <h1 className="mt-4 text-[clamp(2.7rem,7vw,5.8rem)] font-bold leading-[0.99] tracking-[-0.055em] text-ink">
            Work, with its
            <span className="block font-serif font-normal italic text-flame">edges intact.</span>
          </h1>
          <p className="mt-6 max-w-[39rem] text-[clamp(1rem,1.55vw,1.2rem)] leading-relaxed text-ink-soft">
            A closer look at the problem, the system boundaries and what the public evidence actually supports. Prototype and release status stay visible.
          </p>
        </header>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 xl:mt-20 xl:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <li key={project.id} className="h-full min-w-0">
              <article className="group editorial-card-strong flex h-full min-w-0 flex-col overflow-hidden p-3 transition-[border-color,transform] duration-300 hover:-translate-y-1">

                <ProjectArtwork projectId={project.id} compact />
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <div className="flex items-center justify-between gap-3 font-mono text-[0.625rem] uppercase tracking-[0.15em] text-ink-muted">
                    <span>{String(index + 1).padStart(2, "0")} / {project.category}</span>
                    <span>{project.period}</span>
                  </div>
                  <h2 className="mt-4 text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-ink">
                    <Link href={project.links.caseStudy} className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame">
                      {project.name}
                    </Link>
                  </h2>
                  <p className="mt-1.5 font-serif text-[1.12rem] italic text-flame">{project.tagline}</p>
                  <p className="mt-3 text-[0.75rem] font-semibold text-ink">{project.role}</p>
                  <p className="mt-3 flex-1 text-sm leading-[1.7] text-ink-soft">{project.summary}</p>
                  <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-soft">{project.contribution}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
                    {project.stack.map((technology) => <li key={technology} className="skill-chip">{technology}</li>)}
                  </ul>

                  <div className="mt-4 border-t pt-4" style={{ borderColor: "var(--editorial-border)" }}>
                    <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">Status · {project.status}</p>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-soft">{project.maturity}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 text-[0.8125rem] font-semibold">
                    <Link href={project.links.caseStudy} className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame">
                      Read case study
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                    <span className="truncate font-mono text-[0.625rem] font-normal uppercase tracking-[0.12em] text-ink-muted">
                      {project.status}
                    </span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t pt-6" style={{ borderColor: "var(--divider)" }}>
          <p className="max-w-[38rem] text-sm leading-relaxed text-ink-muted">
            Illustrative artwork is conceptual—not a product screenshot. Sources and verification boundaries appear inside each case study.
          </p>
          <Link href="/about" className="inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold text-ink transition-colors hover:border-flame hover:text-flame" style={{ borderColor: "var(--editorial-border)" }}>
            About Vinit <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}

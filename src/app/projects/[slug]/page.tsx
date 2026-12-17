import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, CircleHelp, FlaskConical, Layers3, Mail, Minus, ShieldCheck } from "lucide-react";
import { CaseStudyWalkthrough } from "@/components/projects/CaseStudyWalkthrough";
import { ProjectArtwork } from "@/components/projects/ProjectArtwork";
import { BreadcrumbJsonLd, CreativeWorkJsonLd } from "@/components/StructuredData";
import { projectsById, featuredProjects, type ProjectId } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";
import { personal } from "@/config/personal";
import { siteUrl } from "@/config/site";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsById[slug as ProjectId];
  const study = caseStudies[slug as ProjectId];
  if (!project || !study) return { title: "Project not found" };

  const description = `${project.name}: ${study.positioning}`;
  const ogTitle = `${project.name} case study`;
  return {
    title: ogTitle,
    description,
    alternates: { canonical: project.links.caseStudy },
    openGraph: {
      title: `${project.name} · Vinit Kumar`,
      description,
      type: "article",
      url: `${siteUrl}${project.links.caseStudy}`,
      images: [{ url: `/projects/${project.id}/opengraph-image`, width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} · Vinit Kumar`,
      description,
      images: [`/projects/${project.id}/opengraph-image`],
    },
  };
}

function EvidenceList({
  title,
  intro,
  items,
  kind,
}: {
  title: string;
  intro: string;
  items: string[];
  kind: "implemented" | "prototype" | "planned";
}) {
  const Icon = kind === "implemented" ? Check : kind === "prototype" ? FlaskConical : CircleHelp;
  const iconColor = kind === "implemented" ? "var(--accent-emerald)" : kind === "prototype" ? "var(--lavender)" : "var(--text-muted)";
  return (
    <section className="editorial-card p-5 sm:p-6">
      <div className="flex items-center gap-2.5">
        <Icon className="h-4 w-4" style={{ color: iconColor }} aria-hidden="true" />
        <h3 className="text-[1.05rem] font-semibold text-ink">{title}</h3>
      </div>
      <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-muted">{intro}</p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[0.875rem] leading-[1.7] text-ink-soft">
            <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full" style={{ background: iconColor }} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsById[slug as ProjectId];
  const study = caseStudies[slug as ProjectId];
  if (!project || !study) notFound();

  return (
    <main id="app-content" className="min-h-screen px-6 pb-24 pt-28 sm:px-10 lg:px-16 lg:pt-36">
      <article className="mx-auto w-full max-w-[76rem]">
        <BreadcrumbJsonLd name={project.name} path={project.links.caseStudy} parent="Projects" />
        <CreativeWorkJsonLd
          name={project.name}
          path={project.links.caseStudy}
          description={study.positioning}
          stack={project.stack}
          author={project.id === "shramik" ? personal.name : null}
        />
        <nav aria-label="Breadcrumb" className="mb-9">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            <li><Link href="/" className="transition-colors hover:text-flame">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
            <li><Link href="/projects" className="transition-colors hover:text-flame">Projects</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
            <li aria-current="page" className="text-ink">{project.name}</li>
          </ol>
        </nav>

        <header className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.74fr)] lg:items-end lg:gap-14">
          <div>
            <p className="eyebrow">{project.category} · {project.period}</p>
            <h1 className="mt-4 text-[clamp(2.65rem,7vw,5.9rem)] font-bold leading-[0.98] tracking-[-0.055em] text-ink">
              {project.name}
            </h1>
            <p className="mt-3 font-serif text-[clamp(1.4rem,3vw,2.1rem)] italic text-flame">{project.tagline}</p>
            {project.context && <p className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">{project.context}</p>}
            <p className="mt-5 max-w-[44rem] text-[clamp(1rem,1.6vw,1.2rem)] leading-[1.75] text-ink-soft">{study.positioning}</p>
            <nav aria-label={`${project.name} source links`} className="mt-6 flex flex-wrap gap-2.5">
              <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold text-ink transition-colors hover:border-flame hover:text-flame" style={{ borderColor: "var(--editorial-border)" }}>
                Repository source <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {project.links.evidence.map((source) => (
                <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-flame hover:text-flame" style={{ borderColor: "var(--editorial-border)" }}>
                  {source.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>

          <aside className="editorial-card-strong p-5 sm:p-6" aria-label="Project status and attribution">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow">STATUS · {project.status}</p>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border" style={{ borderColor: "var(--editorial-border)" }} aria-hidden="true">
                <Layers3 className="h-4 w-4 text-flame" />
              </span>
            </div>
            <p className="mt-4 text-sm leading-[1.7] text-ink">{project.maturity}</p>
            <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--editorial-border)" }}>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">Vinit’s role</p>
              <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-soft">{project.role}</p>
              <p className="mt-4 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">Contribution</p>
              <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-soft">{project.contribution}</p>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Repository-documented technologies">
              {project.stack.map((technology) => <li key={technology} className="skill-chip">{technology}</li>)}
            </ul>
          </aside>
        </header>

        <figure className="mt-10 sm:mt-14">
          <ProjectArtwork projectId={project.id} />
          <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-2 text-[0.6875rem] leading-relaxed text-ink-muted">
            <span>{study.illustrationCaption}</span>
            <span>Editorial concept · not an interface capture</span>
          </figcaption>
        </figure>

        <p className="mt-6 max-w-[64rem] border-l pl-4 text-[0.8125rem] leading-relaxed text-ink-muted" style={{ borderColor: "var(--flame)" }}>
          <span className="font-semibold text-ink-soft">Evidence note · </span>{study.sourceNote}
        </p>

        <section className="mt-16 grid gap-8 border-t pt-10 lg:grid-cols-[minmax(12rem,0.48fr)_minmax(0,1.52fr)] lg:gap-16" style={{ borderColor: "var(--divider)" }} aria-labelledby="case-overview-title">
          <div>
            <p className="eyebrow">01 / CONTEXT</p>
            <h2 id="case-overview-title" className="mt-3 text-[clamp(1.7rem,4vw,2.5rem)] font-semibold tracking-[-0.035em] text-ink">The problem, carefully framed.</h2>
          </div>
          <div className="grid gap-7 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <p className="text-[1.05rem] leading-[1.8] text-ink">{study.problem.summary}</p>
            </div>
            <div>
              <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-flame">Intended audience</h3>
              <p className="mt-2 text-sm leading-[1.75] text-ink-soft">{study.problem.audience}</p>
            </div>
            <div>
              <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-flame">The constraint</h3>
              <p className="mt-2 text-sm leading-[1.75] text-ink-soft">{study.problem.limitation}</p>
            </div>
            <div className="sm:col-span-2 rounded-xl border p-5" style={{ borderColor: "var(--editorial-border)", background: "var(--editorial-fill)" }}>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">Project intent</p>
              <p className="mt-2 text-sm leading-[1.75] text-ink-soft">{study.problem.intent}</p>
            </div>
          </div>
        </section>

        <CaseStudyWalkthrough projectName={project.name} steps={study.walkthrough} />

        <details className="mt-10 border-y py-4" style={{ borderColor: "var(--divider)" }}>
          <summary className="cursor-pointer text-sm font-semibold text-ink hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame">
            Additional scope and implementation details
          </summary>
          <section className="mt-6 border-t pt-7" style={{ borderColor: "var(--divider)" }} aria-labelledby="case-solution-title">
          <div className="max-w-[52rem]">
            <p className="eyebrow">02 / SCOPE</p>
            <h2 id="case-solution-title" className="mt-3 text-[clamp(1.7rem,4vw,2.5rem)] font-semibold tracking-[-0.035em] text-ink">What exists—and what does not.</h2>
            <p className="mt-4 text-[0.9375rem] leading-[1.8] text-ink-soft">{study.solution.summary}</p>
            <p className="mt-3 text-[0.75rem] leading-relaxed text-ink-muted">
              These are repository-level project facts. They are not all individual contributions attributed to {personal.name}.
            </p>
          </div>
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            <EvidenceList kind="implemented" title="Repository-present" intro="Source or documented implementation is present." items={study.solution.implemented} />
            <EvidenceList kind="prototype" title="Prototype / qualified" intro="Present with explicit maturity or verification limits." items={study.solution.prototype} />
            <EvidenceList kind="planned" title="Planned / next" intro="Direction or future work, not a current capability." items={study.solution.planned} />
          </div>
          </section>
        </details>

        <section className="mt-16 border-t pt-10" style={{ borderColor: "var(--divider)" }} aria-labelledby="case-architecture-title">
          <div className="grid gap-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-end">
            <div>
              <p className="eyebrow">03 / SYSTEM MAP</p>
              <h2 id="case-architecture-title" className="mt-3 text-[clamp(1.7rem,4vw,2.5rem)] font-semibold tracking-[-0.035em] text-ink">Architecture, at the boundary.</h2>
            </div>
            <p className="text-sm leading-[1.8] text-ink-soft">{study.architecture.summary}</p>
          </div>
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {study.architecture.groups.map((group) => (
              <section key={group.label} className="editorial-card-strong p-5 sm:p-6" aria-label={group.label}>
                <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.17em] text-flame">{group.label}</h3>
                <ol className="mt-5 space-y-3">
                  {group.nodes.map((node, index) => (
                    <li key={node.title} className="relative flex gap-3 rounded-xl border p-4" style={{ borderColor: "var(--editorial-border)", background: "var(--editorial-fill)" }}>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[0.625rem] text-flame" style={{ borderColor: "var(--editorial-border)" }}>{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <h4 className="text-sm font-semibold text-ink">{node.title}</h4>
                        <p className="mt-1 text-[0.8125rem] leading-relaxed text-ink-muted">{node.detail}</p>
                      </div>
                      {index < group.nodes.length - 1 && (
                        <>
                          <span className="absolute -bottom-3 left-1/2 z-10 -translate-x-1/2 text-flame" aria-hidden="true">↓</span>
                          <span className="sr-only">Flows next to {group.nodes[index + 1]?.title}.</span>
                        </>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
          <p className="mt-4 max-w-[66rem] text-[0.75rem] leading-relaxed text-ink-muted">{study.architecture.note}</p>
        </section>

        <section className="mt-16 border-t pt-10" style={{ borderColor: "var(--divider)" }} aria-labelledby="case-engineering-title">
          <p className="eyebrow">ENGINEERING DECISION</p>
          <h2 id="case-engineering-title" className="mt-3 text-[clamp(1.7rem,4vw,2.5rem)] font-semibold tracking-[-0.035em] text-ink">Challenge, decision and trade-off.</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {([
              ["Challenge", study.engineering.challenge],
              ["Decision · Vinit’s contribution", study.engineering.decision],
              ["Trade-off", study.engineering.tradeoff],
            ] as const).map(([label, copy]) => (
              <article key={label} className="editorial-card p-5 sm:p-6">
                <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.17em] text-flame">{label}</h3>
                <p className="mt-3 text-sm leading-[1.8] text-ink-soft">{copy}</p>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <article className="editorial-card-strong p-5 sm:p-6">
              <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.17em] text-ink-muted">Result</h3>
              <p className="mt-3 text-sm leading-[1.8] text-ink-soft">{study.result}</p>
            </article>
            <article className="editorial-card-strong p-5 sm:p-6">
              <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.17em] text-ink-muted">Limitation</h3>
              <p className="mt-3 text-sm leading-[1.8] text-ink-soft">{study.limitation}</p>
            </article>
          </div>
        </section>

        <details className="mt-10 border-y py-4" style={{ borderColor: "var(--divider)" }}>
          <summary className="cursor-pointer text-sm font-semibold text-ink hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame">
            More technical decisions and verification notes
          </summary>
          <div className="mt-6 grid gap-10 border-t pt-7 lg:grid-cols-2" style={{ borderColor: "var(--divider)" }}>
            <section aria-labelledby="case-decisions-title">
              <h3 id="case-decisions-title" className="text-base font-semibold text-ink">Additional design decisions</h3>
              <ol className="mt-4 space-y-4">
                {study.decisions.map((decision) => (
                  <li key={decision.title} className="border-l pl-4" style={{ borderColor: "var(--editorial-border)" }}>
                    <h4 className="text-sm font-semibold text-ink">{decision.title}</h4>
                    <p className="mt-1.5 text-sm leading-[1.75] text-ink-soft">{decision.rationale}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="case-verification-title">
              <h3 id="case-verification-title" className="text-base font-semibold text-ink">Evidence notes</h3>
              <ul className="mt-4 space-y-4">
                {study.verification.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-flame" aria-hidden="true" />
                    <div>
                      <h4 className="text-sm font-semibold text-ink">{item.title}</h4>
                      <p className="mt-1.5 text-sm leading-[1.75] text-ink-soft">{item.detail}</p>
                      {item.qualification && <p className="mt-2 text-[0.75rem] leading-relaxed text-ink-muted">{item.qualification}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </details>

        <section className="mt-16 border-t pt-10" style={{ borderColor: "var(--divider)" }} aria-labelledby="case-next-title">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <div>
              <p className="eyebrow">06 / NEXT</p>
              <h2 id="case-next-title" className="mt-3 text-[clamp(1.7rem,4vw,2.5rem)] font-semibold tracking-[-0.035em] text-ink">The next honest step.</h2>
              <ul className="mt-5 space-y-3">
                {study.futureDirection.map((direction) => (
                  <li key={direction} className="flex gap-3 text-sm leading-[1.75] text-ink-soft">
                    <Minus className="mt-1 h-4 w-4 shrink-0 text-flame" aria-hidden="true" />{direction}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="editorial-card-strong flex flex-col justify-between gap-6 p-6 sm:p-8">
              <div>
                <p className="eyebrow">DISCUSS THE WORK</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">Questions about my role, implementation choices or project constraints are welcome.</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold" style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}>
                  Contact Vinit <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <nav aria-label="Project case study navigation" className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t pt-6" style={{ borderColor: "var(--divider)" }}>
          <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-flame">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-flame">
            Home <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </nav>
      </article>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, MoveUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { EmailActions } from "@/components/contact/EmailActions";
import { personal } from "@/config/personal";
import { siteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Vinit Kumar about internships, thoughtful collaboration, full-stack development and practical AI/ML product work.",
  ...(siteUrl ? { alternates: { canonical: "/contact" } } : {}),
  openGraph: {
    title: "Contact · Vinit Kumar",
    description: personal.contactIntro,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main id="app-content" className="min-h-screen px-6 pb-24 pt-28 sm:px-10 lg:px-16 lg:pt-36">
      <article className="mx-auto w-full max-w-[76rem]">
        <header className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">CONTACT · BHUBANESWAR, ODISHA</p>
            <h1 className="mt-4 max-w-[54rem] text-[clamp(2.7rem,7vw,6rem)] font-bold leading-[0.97] tracking-[-0.055em] text-ink">
              Let’s start with a
              <span className="block font-serif font-normal italic text-flame">clear conversation.</span>
            </h1>
            <p className="mt-6 max-w-[42rem] text-[clamp(1rem,1.6vw,1.2rem)] leading-[1.8] text-ink-soft">{personal.contactIntro}</p>
            <p className="mt-3 max-w-[40rem] text-sm leading-[1.8] text-ink-muted">For an internship, project discussion or collaboration, please use one of the confirmed channels below. There is no form that pretends to submit on your behalf.</p>
          </div>

          <aside className="editorial-card-strong p-6 sm:p-7" aria-label="Contact details">
            <p className="eyebrow">A FEW DETAILS</p>
            <dl className="mt-5 space-y-4">
              <div className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3">
                <dt className="col-span-2 grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  <MapPin className="h-4 w-4 text-flame" aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd className="col-start-2 mt-1 text-sm text-ink-soft">{personal.location}</dd>
              </div>
              <div className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3">
                <dt className="col-span-2 grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  <MoveUpRight className="h-4 w-4 text-flame" aria-hidden="true" />
                  <span>Currently</span>
                </dt>
                <dd className="col-start-2 mt-1 text-sm leading-relaxed text-ink-soft">{personal.availability.text}</dd>
              </div>
            </dl>
            <Link href={personal.resumeUrl} className="mt-6 inline-flex min-h-10 items-center gap-2 border-t pt-4 text-[0.8125rem] font-semibold text-ink-soft transition-colors hover:text-flame" style={{ borderColor: "var(--editorial-border)" }}>
              Résumé {personal.resumeIsPlaceholder ? <span className="font-normal text-ink-muted">(document not supplied)</span> : null}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </aside>
        </header>

        <section className="mt-16 grid gap-8 border-t pt-10 lg:mt-20 lg:grid-cols-[minmax(12rem,0.62fr)_minmax(0,1.38fr)] lg:gap-16" style={{ borderColor: "var(--divider)" }} aria-labelledby="contact-email-title">
          <div>
            <p className="eyebrow">01 / EMAIL</p>
            <h2 id="contact-email-title" className="mt-3 text-[clamp(1.7rem,4vw,2.55rem)] font-semibold tracking-[-0.04em] text-ink">A direct line.</h2>
            <p className="mt-3 max-w-[25rem] text-sm leading-[1.8] text-ink-muted">Use your email application, or copy the confirmed address with the accessible control.</p>
          </div>
          <div className="editorial-card-strong flex flex-col justify-center gap-5 p-6 sm:p-8">
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-ink-muted">Open to internships &amp; collaborations</p>
            <EmailActions />
            <p className="text-[0.6875rem] leading-relaxed text-ink-muted">Copy feedback is announced to screen readers. If clipboard access is blocked, the address remains selectable above.</p>
          </div>
        </section>

        <section className="mt-14 grid gap-4 sm:grid-cols-2" aria-label="Other confirmed contact channels">
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="editorial-card group flex min-h-28 items-center justify-between gap-4 p-5 transition-colors hover:border-flame sm:p-6" style={{ borderColor: "var(--editorial-border)" }}>
            <span className="flex items-center gap-3"><span className="inline-flex h-10 w-10 items-center justify-center rounded-full border" style={{ borderColor: "var(--editorial-border)" }}><LinkedinIcon className="h-4 w-4 text-flame" /></span><span><span className="block text-sm font-semibold text-ink">LinkedIn</span><span className="mt-1 block text-[0.75rem] text-ink-muted">Open the confirmed profile</span></span></span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="editorial-card group flex min-h-28 items-center justify-between gap-4 p-5 transition-colors hover:border-flame sm:p-6" style={{ borderColor: "var(--editorial-border)" }}>
            <span className="flex items-center gap-3"><span className="inline-flex h-10 w-10 items-center justify-center rounded-full border" style={{ borderColor: "var(--editorial-border)" }}><GithubIcon className="h-4 w-4 text-flame" /></span><span><span className="block text-sm font-semibold text-ink">GitHub</span><span className="mt-1 block text-[0.75rem] text-ink-muted">Public code and projects</span></span></span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </section>

        <section className="mt-16 border-t pt-8" style={{ borderColor: "var(--divider)" }} aria-label="More pages">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm leading-relaxed text-ink-muted">Want context first? Read the about page or browse the project case studies.</p>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/about" className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold text-ink transition-colors hover:border-flame hover:text-flame" style={{ borderColor: "var(--editorial-border)" }}>About <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
              <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold" style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}>Projects <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}

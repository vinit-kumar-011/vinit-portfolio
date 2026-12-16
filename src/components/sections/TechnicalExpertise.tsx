"use client";

import { useState, type ReactNode } from "react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { motion, useReducedMotion } from "motion/react";

/**
 * Section 02 — Technical Expertise. Asymmetric bento of five capability
 * areas drawn strictly from the verified skills inventory and the brief.
 * Text chips only (no icons for unverified technologies), no skill
 * percentages, no false proficiency claims.
 */

type BentoCardProps = {
  title: string;
  chips: string[];
  detail: string;
  visual: ReactNode;
  className?: string;
  accent?: "flame" | "lavender" | "emerald" | "ice";
};

function BentoCard({ title, chips, detail, visual, className = "", accent = "flame" }: BentoCardProps) {
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const accentVar =
    accent === "lavender"
      ? "var(--lavender)"
      : accent === "emerald"
        ? "var(--accent-emerald)"
        : accent === "ice"
          ? "var(--accent-ice)"
          : "var(--flame)";

  return (
    <motion.div
      className={`editorial-card group relative overflow-hidden p-6 sm:p-7 ${className}`}
      whileHover={reduced ? undefined : { rotateX: 1.8, rotateY: -1.8, scale: 1.008 }}
      transition={{ type: "spring", stiffness: 180, damping: 22 }}
      style={{ transformPerspective: 1200 }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
        e.currentTarget.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
      }}
    >
      {/* Cursor-responsive lighting */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 hover:opacity-100"
        style={{
          background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--flame) 7%, transparent), transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[1.15rem] font-semibold tracking-tight text-ink">{title}</h3>
            <ul className="mt-3.5 flex flex-wrap gap-1.5">
              {chips.map((chip) => (
                <li key={chip} className="skill-chip">
                  {chip}
                </li>
              ))}
            </ul>
          </div>
          <div className="w-[42%] shrink-0 pt-1">{visual}</div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-5 inline-flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink"
          style={{ color: expanded ? accentVar : undefined }}
        >
          <svg
            viewBox="0 0 12 12"
            className={`h-2.5 w-2.5 transition-transform duration-300 ${expanded ? "rotate-90" : ""}`}
            aria-hidden="true"
          >
            <path d="M4 2.5 8 6l-4 3.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
          Details
        </button>
        <div
          className="grid transition-[grid-template-rows] duration-[400ms] ease-out"
          style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <p className="mt-3 max-w-[34rem] text-[0.8125rem] leading-relaxed text-ink-soft">{detail}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CodeVisual() {
  return (
    <div
      className="rounded-xl border p-3.5 font-mono text-[0.5625rem] leading-[1.75] sm:text-[0.625rem]"
      style={{ borderColor: "var(--editorial-border)", background: "var(--editorial-fill)" }}
      aria-hidden="true"
    >
      <p>
        <span style={{ color: "var(--lavender)" }}>const</span>{" "}
        <span style={{ color: "var(--flame)" }}>build</span> {"= {"}
      </p>
      <p className="pl-3">
        {"stack: ["}
        <span style={{ color: "var(--accent-emerald)" }}>{'"React"'}</span>
        {", "}
        <span style={{ color: "var(--accent-emerald)" }}>{'"Next.js"'}</span>
        {", "}
        <span style={{ color: "var(--accent-emerald)" }}>{'"TypeScript"'}</span>
        {"],"}
      </p>
      <p className="pl-3">
        {"apis: "}
        <span style={{ color: "var(--accent-emerald)" }}>{'"REST, integrated"'}</span>
        {","}
      </p>
      <p className="pl-3">
        {"layout: "}
        <span style={{ color: "var(--accent-emerald)" }}>{'"responsive"'}</span>
        {","}
      </p>
      <p>{"}"}</p>
    </div>
  );
}

function DataVisual() {
  return (
    <div className="flex h-16 items-end gap-1.5" aria-hidden="true">
      {[38, 55, 42, 68, 51, 74, 62, 80, 70].map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm"
          style={{
            height: `${h}%`,
            background: `color-mix(in srgb, var(--lavender) ${28 + i * 6}%, transparent)`,
          }}
        />
      ))}
    </div>
  );
}

function PipelineVisual() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {["Ingest", "API", "DB"].map((label, i) => (
        <div key={label} className="flex items-center gap-1.5">
          <div
            className="rounded-md border px-2 py-1.5 font-mono text-[0.5625rem] text-ink-muted"
            style={{ borderColor: "var(--editorial-border)", background: "var(--editorial-fill)" }}
          >
            {label}
          </div>
          {i < 2 && (
            <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" style={{ color: "var(--accent-emerald)" }}>
              <path d="M2 5h6M6 2.5 8.5 5 6 7.5" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

function CommitVisual() {
  return (
    <div className="space-y-1.5" aria-hidden="true">
      {["feat: stack choreography", "fix: theme token contrast", "test: a11y pass"].map((msg, i) => (
        <div key={msg} className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: ["var(--flame)", "var(--lavender)", "var(--accent-emerald)"][i] }} />
          <span className="truncate font-mono text-[0.5625rem] text-ink-muted">{msg}</span>
        </div>
      ))}
    </div>
  );
}

function ProductVisual() {
  return (
    <div className="relative h-16" aria-hidden="true">
      <svg viewBox="0 0 120 64" className="h-full w-full">
        <polyline
          points="20,52 46,16 72,40 102,12"
          fill="none"
          stroke="var(--flame)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="4 3"
        />
        {[[20, 52], [46, 16], [72, 40], [102, 12]].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.2" fill="var(--bg)" stroke="var(--lavender)" strokeWidth="1.4" />
        ))}
      </svg>
    </div>
  );
}

export function TechnicalExpertise() {
  return (
    <div>
      <SectionHeading
        eyebrow="02 / TECHNICAL EXPERTISE"
        lines={[<>My engineering <em className="font-serif font-normal italic text-flame">toolkit.</em></>]}
        supporting="A practical toolkit built through products, hackathons and hands-on engineering work — not a list of logos, but the capabilities I use to ship."
      />

      <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12 lg:mt-16">
        <SectionReveal className="md:col-span-7 md:row-span-2">
          <BentoCard
            title="Software Engineering"
            chips={["React", "Next.js", "TypeScript", "API integration", "Responsive web applications"]}
            detail="Full-stack application development with modern React tooling: component architecture, typed contracts, integrated APIs and responsive interfaces built to stay maintainable. React, Next.js and TypeScript power this portfolio itself."
            visual={<CodeVisual />}
            className="h-full"
          />
        </SectionReveal>

        <SectionReveal delay={0.06} className="md:col-span-5">
          <BentoCard
            title="AI & Machine Learning"
            chips={["Python", "Machine Learning", "AI integration", "Predictive analytics", "Structured AI outputs"]}
            detail="Practical ML and AI integration: structured outputs, predictive analytics and model-assisted workflows grounded in real data pipelines. Focused on applied engineering — not research claims."
            visual={<DataVisual />}
            accent="lavender"
          />
        </SectionReveal>

        <SectionReveal delay={0.1} className="md:col-span-5">
          <BentoCard
            title="Backend & Data"
            chips={["FastAPI", "Flask", "PostgreSQL", "Supabase", "MySQL", "REST APIs"]}
            detail="Data ingestion pipelines, typed API layers and relational modelling — from Supabase-backed prototypes to FastAPI services with SQL and NoSQL persistence, including validation and automated test suites."
            visual={<PipelineVisual />}
            accent="emerald"
          />
        </SectionReveal>

        <SectionReveal delay={0.06} className="md:col-span-4">
          <BentoCard
            title="Engineering Tools"
            chips={["Git", "GitHub", "Testing", "Deployment workflows"]}
            detail="Version control discipline, review-ready workflows, automated testing with Jest and Playwright, and deployment pipelines with GitHub Actions and Vercel."
            visual={<CommitVisual />}
            accent="ice"
          />
        </SectionReveal>

        <SectionReveal delay={0.1} className="md:col-span-8">
          <BentoCard
            title="Product Engineering"
            chips={["Problem discovery", "Product architecture", "UI/UX", "Team collaboration", "Hackathon development"]}
            detail="From problem discovery to shipped interface — architecture decisions, contract-first collaboration and hackathon execution, as verified in SHRAMIK, BriefReady and PolarLog."
            visual={<ProductVisual />}
          />
        </SectionReveal>
      </div>
    </div>
  );
}

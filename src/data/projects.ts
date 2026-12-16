/**
 * Featured project data — publicly displayed on the portfolio.
 *
 * Every field is sourced from verified public evidence (repository READMEs,
 * documentation, commit history, live deployments audited 2026-12-16). Projects pending verification
 * are excluded from this public registry.
 */

export type ProjectAccent = "emerald" | "lavender" | "ice";

export type Project = {
  id: string;
  /** Exact project name — SHRAMIK is always uppercase, never "Sramik/Shramik/Sharmik". */
  name: string;
  tagline: string;
  category: string;
  /** Verified event / team context line. */
  context?: string;
  /** Short, factual summary derived from verified project documentation. */
  summary: string;
  /** Verified contribution statement. */
  contribution: string;
  /** Verified technologies only. */
  stack: string[];
  /** Verified maturity statement — mirrors the repository's own status language. */
  maturity: string;
  accent: ProjectAccent;
  links: {
    caseStudy?: string;
    repo?: string;
    /** Displayed only when the deployment has been verified live. */
    demo?: string;
  };
};

export const featuredProjects: Project[] = [
  {
    id: "shramik",
    name: "SHRAMIK",
    tagline: "Evidence-Driven Labour Market Intelligence",
    category: "Data Engineering · Machine Learning",
    summary:
      "Evidence-driven labour market intelligence and skill shortage early-warning platform: structured labour-market data, occupation taxonomies, analytics and machine learning for skill-gap analysis.",
    contribution: "Repository owner & primary developer",
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Supabase", "React", "TypeScript", "Vite"],
    maturity: "Work in progress — no verified stable release",
    accent: "emerald",
    links: {
      repo: "https://github.com/vinit-kumar-011/SHRAMIK",
      demo: "https://shramik-unified-app.vercel.app",
    },
  },
  {
    id: "briefready",
    name: "BriefReady",
    tagline: "AI-Powered Scope Compiler",
    category: "AI · Product Engineering",
    context: "CodeEncoders 2026 · Team Byte Benders · ITER, Bhubaneswar",
    summary:
      "AI-powered scope compiler for freelancers and small teams: turns messy client requests into evidence-backed, editable project briefs with requirement unit tests and intelligent decision routing.",
    contribution:
      "Team Lead & Product Architect — frontend direction and development, architecture, Gemini integration, backend assistance, integration and QA",
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Supabase",
      "Gemini",
      "Zod",
      "Vitest",
    ],
    maturity: "Functional hackathon prototype with documented backend deployment and integration testing",
    accent: "lavender",
    links: {
      repo: "https://github.com/vinit-kumar-011/BriefReady",
      demo: "https://briefready-pied-one.vercel.app",
    },
  },
  {
    id: "polarlog",
    name: "PolarLog",
    tagline: "Polar Expedition Logistics & Asset Management",
    category: "Full-Stack Development",
    context: "Smart India Hackathon 2026 · SIH26062 · Team ByteBenders",
    summary:
      "Integrated logistics and asset management platform for Indian polar expeditions: cargo, shipments, station inventory, personnel, operational alerts, role-based access and an offline-first workflow.",
    contribution: "Team project — individual contribution pending confirmation",
    stack: ["HTML/CSS/JS", "Bootstrap 5", "Chart.js", "Python", "Flask", "MySQL"],
    maturity: "Active prototype",
    accent: "ice",
    links: {
      repo: "https://github.com/vinit-kumar-011/PolarLog",
    },
  },
];

/**
 * Public project registry. Facts were checked against repository source and
 * documentation reviewed on 2026-12-16. Repo-listed URLs are qualified where
 * they were not independently rechecked; project maturity is kept explicit.
 */

export type ProjectId = "shramik" | "briefready" | "polarlog";
export type ProjectAccent = "emerald" | "lavender" | "ice";

export type Project = {
  id: ProjectId;
  name: string;
  shortName: string;
  tagline: string;
  category: string;
  period: string;
  context?: string;
  summary: string;
  contribution: string;
  stack: string[];
  status: string;
  maturity: string;
  accent: ProjectAccent;
  links: {
    caseStudy: string;
    repo: string;
    /** Repository-documented deployment, not independently verified here. */
    demo?: string;
  };
  demoNote?: string;
};

export const projectsById: Record<ProjectId, Project> = {
  shramik: {
    id: "shramik",
    name: "SHRAMIK",
    shortName: "Sh.",
    tagline: "Workforce intelligence, grounded in evidence",
    category: "AI / DATA",
    period: "2026",
    context: "Unified workspace on a public feature branch",
    summary:
      "A workforce-intelligence workspace exploring labour-market evidence, skill demand and supply, and early-warning workflows. The project distinguishes source-backed information from illustrative data and marks analytics unavailable where validated data or service contracts are absent.",
    contribution:
      "Repository owner; specific responsibilities on the public feature-branch workspace are not independently confirmed.",
    stack: ["React", "TypeScript", "Vite", "Python", "FastAPI", "Supabase"],
    status: "Work in progress",
    maturity:
      "Work in progress — unified React / TypeScript / Vite workspace is on a public feature branch; validated analytics and the complete dashboard API remain incomplete",
    accent: "emerald",
    links: {
      caseStudy: "/projects/shramik",
      repo: "https://github.com/vinit-kumar-011/SHRAMIK",
    },
  },
  briefready: {
    id: "briefready",
    name: "BriefReady",
    shortName: "Br.",
    tagline: "An evidence-backed scope compiler",
    category: "AI · PRODUCT ENGINEERING",
    period: "2026",
    context: "CodeEncoders 2026 · Team Byte Benders · ITER, Bhubaneswar",
    summary:
      "A scope-management tool that turns ambiguous client requests into evidence-backed project briefs, questions and reviewable decisions, while keeping AI-proposed requirements separate from human-confirmed commitments.",
    contribution:
      "Per the project README’s team table: Team Lead & Product Architect — frontend direction and development, architecture, Gemini integration, backend assistance, integration and QA (repository attribution; not independently confirmed).",
    stack: ["Next.js", "TypeScript", "Supabase", "Gemini Flash", "Zod", "Vitest"],
    status: "Release candidate",
    maturity:
      "Release candidate — contract v4.1.2; the repository records 40 PASS / 0 FAIL / 0 SKIP backend gates, while integrated browser and full production acceptance remain unverified",
    accent: "lavender",
    demoNote:
      "The repository records live backend smoke and gate evidence for this URL. The URL was not independently rechecked in this audit; backend gates do not establish full production acceptance.",
    links: {
      caseStudy: "/projects/briefready",
      repo: "https://github.com/vinit-kumar-011/BriefReady",
      demo: "https://briefready-pied-one.vercel.app",
    },
  },
  polarlog: {
    id: "polarlog",
    name: "PolarLog",
    shortName: "Po.",
    tagline: "Logistics for remote polar operations",
    category: "FULL-STACK DEVELOPMENT",
    period: "2026",
    context: "Smart India Hackathon 2026 · SIH26062 · Team ByteBenders",
    summary:
      "An in-development logistics and asset-management prototype for Indian polar expeditions, with repository modules for cargo, shipments, station inventory, personnel and operational alerts. The source includes local caching and queued-sync code; production operation is not claimed.",
    contribution: "Team project — individual contribution pending confirmation",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "Chart.js", "Python", "Flask", "MySQL"],
    status: "Active prototype",
    maturity:
      "Active prototype — Smart India Hackathon 2026 project; source inspected, not runtime- or deployment-verified",
    accent: "ice",
    links: {
      caseStudy: "/projects/polarlog",
      repo: "https://github.com/vinit-kumar-011/PolarLog",
    },
  },
};

/** Homepage order is explicit and stays aligned with the hero/card-stack art. */
export const featuredProjects: Project[] = [
  projectsById.shramik,
  projectsById.briefready,
  projectsById.polarlog,
];

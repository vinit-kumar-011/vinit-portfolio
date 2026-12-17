/**
 * Canonical featured-project facts, aligned with the attached résumé and
 * merged public evidence. Keep attribution and prototype boundaries explicit.
 */
import { resumeProfile } from "@/data/resume";

function resumeProject(id: (typeof resumeProfile.projects)[number]["id"]) {
  const entry = resumeProfile.projects.find((project) => project.id === id);
  if (!entry) throw new Error(`Missing résumé project: ${id}`);
  return entry;
}

export type ProjectId = "shramik" | "briefready" | "polarlog";
export type ProjectAccent = "emerald" | "lavender" | "ice";
export type ProjectEvidence = { label: string; url: string };

export type Project = {
  id: ProjectId;
  name: string;
  shortName: string;
  tagline: string;
  category: string;
  period: string;
  context?: string;
  summary: string;
  role: string;
  contribution: string;
  stack: string[];
  status: string;
  maturity: string;
  accent: ProjectAccent;
  links: {
    caseStudy: string;
    repo: string;
    evidence: ProjectEvidence[];
  };
};

export const projectsById: Record<ProjectId, Project> = {
  briefready: {
    id: "briefready",
    name: "BriefReady",
    shortName: "Br.",
    tagline: "Make the unclear reviewable",
    category: "AI · PRODUCT ENGINEERING",
    period: resumeProject("briefready").date,
    context: "CodeEncoders · five-person team",
    summary:
      "Helps freelancers turn vague client requests into reviewable clarification questions and editable project briefs.",
    role: resumeProject("briefready").role,
    contribution:
      "Led the five-person team; integrated evidence-linked Gemini suggestions, added regression tests and built the accessible product tour.",
    stack: [...resumeProject("briefready").stack],
    status: "Release candidate",
    maturity:
      "Release candidate · integrated browser and full production acceptance remain unverified; reported backend checks are not end-to-end acceptance.",
    accent: "lavender",
    links: {
      caseStudy: "/projects/briefready",
      repo: resumeProject("briefready").repo,
      evidence: [
        { label: "PR #4 · freelancer workspace", url: "https://github.com/vinit-kumar-011/BriefReady/pull/4" },
        { label: "PR #9 · integration baseline", url: "https://github.com/vinit-kumar-011/BriefReady/pull/9" },
        { label: "PR #10 · product tour", url: "https://github.com/vinit-kumar-011/BriefReady/pull/10" },
      ],
    },
  },
  shramik: {
    id: "shramik",
    name: "SHRAMIK",
    shortName: "Sh.",
    tagline: "Labour-market APIs, with provenance",
    category: "API · DATA ENGINEERING",
    period: resumeProject("shramik").date,
    context: "Labour-market analytics · public repository",
    summary:
      "A labour-market intelligence project where official figures and sample data need clear boundaries and traceable API behavior.",
    role: resumeProject("shramik").role,
    contribution:
      "Defined REST contracts and official/sample data distinctions; implemented FastAPI request tracing and consistent errors, with four pytest cases.",
    stack: [...resumeProject("shramik").stack],
    status: "API foundation · work in progress",
    maturity:
      "The merged API contract and FastAPI foundation are bounded contributions, not a complete dashboard API, validated analytics service or forecasting release.",
    accent: "emerald",
    links: {
      caseStudy: "/projects/shramik",
      repo: resumeProject("shramik").repo,
      evidence: [
        { label: "PR #47 · API contract", url: "https://github.com/vinit-kumar-011/SHRAMIK/pull/47" },
        { label: "PR #48 · FastAPI foundation", url: "https://github.com/vinit-kumar-011/SHRAMIK/pull/48" },
      ],
    },
  },
  polarlog: {
    id: "polarlog",
    name: "PolarLog",
    shortName: "Po.",
    tagline: "A clearer interface for polar logistics",
    category: "FRONTEND REDESIGN",
    period: resumeProject("polarlog").date,
    context: "Smart India Hackathon · team prototype",
    summary:
      "A logistics prototype for tracking cargo, shipments and inventory across research stations.",
    role: resumeProject("polarlog").role,
    contribution:
      "Redesigned the interface for a polar logistics prototype. Broader backend, AI and operational reliability are not attributed here.",
    stack: [...resumeProject("polarlog").stack],
    status: "Active prototype",
    maturity:
      "Interface redesign contribution; no production deployment, field use, offline reliability or AI capability is claimed.",
    accent: "ice",
    links: {
      caseStudy: "/projects/polarlog",
      repo: resumeProject("polarlog").repo,
      evidence: [
        { label: "Redesign commit", url: "https://github.com/vinit-kumar-011/PolarLog/commit/afdafb1ef9081d769160ecb2b8287ac2f0b9e7b2" },
      ],
    },
  },
};

/** BriefReady leads recruiter surfaces; SHRAMIK and PolarLog follow. */
export const featuredProjects: Project[] = [
  projectsById.briefready,
  projectsById.shramik,
  projectsById.polarlog,
];

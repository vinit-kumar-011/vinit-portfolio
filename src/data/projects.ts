/**
 * Public project registry. Facts were checked against repository source and
 * documentation reviewed on 2026-12-16. Repo-listed URLs are qualified where
 * they were not independently rechecked; project maturity is kept explicit.
 */
import { resumeProfile } from "@/data/resume";

function resumeProject(id: (typeof resumeProfile.projects)[number]["id"]) {
  const entry = resumeProfile.projects.find((project) => project.id === id);
  if (!entry) throw new Error(`Missing résumé project: ${id}`);
  return entry;
}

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
    period: resumeProject("shramik").date,
    context: "Unified workspace on a public feature branch",
    summary: resumeProject("shramik").contributions[0],
    contribution: `${resumeProject("shramik").role}: ${resumeProject("shramik").contributions[1]}`,
    stack: [...resumeProject("shramik").stack],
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
    period: resumeProject("briefready").date,
    context: "CodeEncoders · team project",
    summary: resumeProject("briefready").contributions[0],
    contribution: `${resumeProject("briefready").role}: ${resumeProject("briefready").contributions.slice(1).join(" ")}`,
    stack: [...resumeProject("briefready").stack],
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
    period: resumeProject("polarlog").date,
    context: "Smart India Hackathon · team project",
    summary: resumeProject("polarlog").contributions[0],
    contribution: resumeProject("polarlog").role,
    stack: [...resumeProject("polarlog").stack],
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

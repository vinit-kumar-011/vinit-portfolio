/** Dated milestones drawn from the supplied résumé and public source history. */
import { resumeProfile } from "@/data/resume";

export type Milestone = {
  id: string;
  date: string;
  title: string;
  description: string;
  fullDescription: string;
  responsibility: string;
  projectPath: string;
  repoUrl: string;
};

const briefready = resumeProfile.projects.find((project) => project.id === "briefready")!;
const shramik = resumeProfile.projects.find((project) => project.id === "shramik")!;
const polarlog = resumeProfile.projects.find((project) => project.id === "polarlog")!;

export const milestones: Milestone[] = [
  {
    id: "briefready-codeencoders",
    date: "December 2026",
    title: "BriefReady · CodeEncoders",
    description: "Led a five-person team building a workflow for reviewable AI-assisted project briefs.",
    fullDescription: `${briefready.contributions[0]} ${briefready.contributions[1]} ${briefready.contributions[2]} ${briefready.contributions[3]}`,
    responsibility: briefready.role,
    projectPath: briefready.caseStudy,
    repoUrl: briefready.repo,
  },
  {
    id: "shramik-api",
    date: "October 2026",
    title: "SHRAMIK · labour-market APIs",
    description: "Defined data contracts and added request tracing and error handling to a FastAPI foundation.",
    fullDescription: `${shramik.contributions[0]} ${shramik.contributions[1]}`,
    responsibility: shramik.role,
    projectPath: shramik.caseStudy,
    repoUrl: shramik.repo,
  },
  {
    id: "polarlog-redesign",
    date: "September 2026",
    title: "PolarLog · logistics interface",
    description: "Redesigned the interface for a team logistics prototype in Smart India Hackathon.",
    fullDescription: polarlog.contributions[0],
    responsibility: polarlog.role,
    projectPath: polarlog.caseStudy,
    repoUrl: polarlog.repo,
  },
];

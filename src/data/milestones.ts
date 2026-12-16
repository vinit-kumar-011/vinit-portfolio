/**
 * Verified developer-journey milestones.
 *
 * Only contexts confirmed during the December 2026 repository audit are
 * listed. Participation is described as
 * participation — never as a victory, award or finalist achievement unless
 * verified. Where exact event dates are unavailable the year is used.
 */

export type Milestone = {
  id: string;
  /** Year or exact date where verified. */
  date: string;
  title: string;
  description: string;
  /** Verified responsibility / role statement. */
  responsibility: string;
  /** Sets the project-preview dialog action when present. */
  previewProjectId?: "shramik" | "briefready" | "polarlog";
};

export const milestones: Milestone[] = [
  {
    id: "polarlog-sih2026",
    date: "2026",
    title: "PolarLog · Smart India Hackathon 2026",
    description:
      "Team ByteBenders developed an integrated logistics and asset management prototype for Indian polar expeditions under problem statement SIH26062 — cargo, shipments, station inventory, personnel and operational alerts in one platform.",
    responsibility: "Team project — individual contribution pending confirmation",
    previewProjectId: "polarlog",
  },
  {
    id: "shramik-platform",
    date: "2026",
    title: "SHRAMIK · Labour Market Intelligence",
    description:
      "An evidence-driven labour market intelligence and skill shortage early-warning platform: structured government datasets, occupation taxonomies, analytics pipelines and machine-learning baselines for skill-gap analysis.",
    responsibility: "Repository owner",
    previewProjectId: "shramik",
  },
  {
    id: "briefready-codeencoders",
    date: "2026",
    title: "BriefReady · CodeEncoders 2026",
    description:
      "Team Byte Benders (ITER, Bhubaneswar) built an AI-powered scope compiler through CodeEncoders 2026 Round 2 — a functional hackathon prototype with documented backend deployment and integration testing.",
    responsibility: "Team Lead & Product Architect",
    previewProjectId: "briefready",
  },
];

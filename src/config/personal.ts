/**
 * Central, editable personal configuration for the VINIT. portfolio.
 *
 * Everything that is personal data lives here — nothing personal is hardcoded
 * inside components. Add or edit values as details are supplied; UI surfaces
 * (social links, résumé button, availability badge, metrics) read from this file.
 */
import { resumeProfile } from "@/data/resume";

export type SocialLink = {
  id: string;
  label: string;
  url: string;
  icon: "github" | "linkedin" | "youtube" | "mail";
};

export type MetricItem = {
  id: string;
  /** Literal value, or a key resolved from verified data at render time. */
  value: string;
  label: string;
  icon: "code" | "trophy" | "github";
};

export const personal = {
  name: "Vinit Kumar",
  wordmark: "VINIT.",
  /** Sourced from the attached résumé and shared profile data. */
  location: resumeProfile.location,
  role: resumeProfile.role,
  education: resumeProfile.education.degree,

  headline: {
    intro: "Hi, I’m Vinit Kumar —",
    emphasisA: "a ",
    emphasisAItalic: "Full-Stack Developer",
    emphasisB: "& ",
    emphasisBItalic: "AI/ML Enthusiast.",
  },

  description: resumeProfile.summary,

  /** Shown only while enabled. */
  availability: {
    enabled: true,
    text: "Open to software engineering and frontend internships",
  },

  github: resumeProfile.github,
  email: resumeProfile.email,
  linkedin: resumeProfile.linkedin,

  /** Confirmed professional channels; UI surfaces derive from this list. */
  socials: [
    {
      id: "github",
      label: "GitHub",
      url: resumeProfile.github,
      icon: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: resumeProfile.linkedin,
      icon: "linkedin",
    },
    {
      id: "email",
      label: "Email",
      url: `mailto:${resumeProfile.email}`,
      icon: "mail",
    },
  ] as SocialLink[],

  /** Recruiter-friendly HTML résumé and original, unchanged PDF file. */
  resumeUrl: "/resume",
  resumePdfUrl: "/Vinit_Kumar_Resume.pdf",

  /**
   * About copy shared by the homepage and /about. No university name,
   * graduation year, internships, awards or employment history are claimed.
   */
  about: {
    headingLineA: "Curious by nature.",
    headingLineB: "Technical by choice.",
    intro: resumeProfile.summary,
    body:
      "I enjoy breaking down complex problems, understanding the systems behind them, and building software that makes those problems easier to solve. My interests span full-stack development, artificial intelligence and the design of meaningful digital products.",
    focus: [
      "Full-stack application development with React, Next.js and TypeScript",
      "Practical AI/ML — structured outputs, predictive analytics and integration",
      "Data-informed product engineering with FastAPI, PostgreSQL and Supabase",
    ],
    philosophy:
      "Learn the system first, then the syntax. I care about understanding why software behaves the way it does — and about shipping work that stays honest about what it does and does not do.",
    productMindset:
      "Hackathons taught me to move quickly without abandoning rigour: clarify the problem, agree on contracts, verify the evidence, and design for the person using the product.",
    learningDirection:
      "I’m building depth across full-stack systems and applied AI/ML, using projects to understand architecture, data flow, evaluation and the details that make products clear to use.",
    collaboration:
      "I’m interested in thoughtful collaboration on useful web products, practical AI/ML integrations and student or team projects where people value curiosity, clear communication and evidence.",
    identity:
      "I’m an engineer in training who also enjoys the craft of the interface: shaping how a system works and how a person experiences it.",
  },

  /** Short brand statement used in the global footer. */
  brandStatement:
    "Software engineering, AI/ML and product craft — building meaningful work with curiosity and care.",

  /** Contact section supporting copy. */
  contactIntro:
    "I’m open to internship opportunities and thoughtful collaboration across software engineering, AI/ML and meaningful product work.",

  /**
   * Metrics strip. Numbers must be verifiable — the "Major Projects" value is
   * resolved from the featured project list in data/projects.ts. Hackathon and
   * open-source entries use non-numerical wording until verified data exists.
   */
  metrics: [
    { id: "projects", value: "auto:projects", label: "Featured Projects", icon: "code" },
    { id: "hackathons", value: "Hackathons", label: "Projects & Competitions", icon: "trophy" },
    { id: "open-source", value: "Open Source", label: "GitHub & Community", icon: "github" },
  ] as MetricItem[],
} as const;

export type Personal = typeof personal;

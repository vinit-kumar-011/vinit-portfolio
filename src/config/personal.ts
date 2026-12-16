/**
 * Central, editable personal configuration for the VINIT. portfolio.
 *
 * Everything that is personal data lives here — nothing personal is hardcoded
 * inside components. Add or edit values as details are supplied; UI surfaces
 * (social links, résumé button, availability badge, metrics) read from this file.
 */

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
  /** Displayed in the global footer — verified location, nothing finer. */
  location: "Bhubaneswar, Odisha, India",
  role: "Full-Stack Developer & AI/ML Enthusiast",
  education: "B.Tech Computer Science and Engineering undergraduate",

  headline: {
    intro: "Hi, I’m Vinit Kumar —",
    emphasisA: "a ",
    emphasisAItalic: "Full-Stack Developer",
    emphasisB: "& ",
    emphasisBItalic: "AI/ML Enthusiast.",
  },

  description:
    "I design and build digital products at the intersection of software engineering, artificial intelligence and real-world problems — creating practical solutions with purpose.",

  /** Shown only while enabled. */
  availability: {
    enabled: true,
    text: "Open to internships & collaborations",
  },

  github: "https://github.com/vinit-kumar-011",

  /**
   * Verified professional links only. LinkedIn, YouTube and email icons appear
   * automatically once their URLs are supplied here — none have been provided
   * yet, so only GitHub is rendered. Example:
   *   { id: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/…", icon: "linkedin" },
   */
  socials: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/vinit-kumar-011",
      icon: "github",
    },
  ] as SocialLink[],

  /** Point this at the real résumé (e.g. "/resume.pdf") once available. */
  resumeUrl: "/resume",
  /** True until a real résumé document is supplied — surfaces honest labels. */
  resumeIsPlaceholder: true,

  /**
   * About section copy (Section 03). Editable text — no university name,
   * graduation year, internships, awards or employment history are claimed.
   */
  about: {
    headingLineA: "Curious by nature.",
    headingLineB: "Technical by choice.",
    intro:
      "I’m a B.Tech Computer Science and Engineering undergraduate exploring software engineering, AI/ML and practical product development.",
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
  },

  /** Short brand statement used in the global footer. */
  brandStatement:
    "Software engineering, AI/ML and product craft — building meaningful work with curiosity and care.",

  /** Contact section supporting copy. */
  contactIntro:
    "I’m interested in software engineering, AI/ML, meaningful products and opportunities to learn through collaboration.",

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

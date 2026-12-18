/**
 * Verified facts shared by the recruiter résumé, personal profile and project
 * summaries. The source document is public/Vinit_Kumar_Resume.pdf.
 */
export const resumeProfile = {
  name: "Vinit Kumar",
  role: "Software developer focused on frontend engineering and applied AI",
  targetRoles: ["Software engineering intern", "Frontend engineering intern"],
  summary:
    "Computer science student seeking a software engineering or frontend internship. Built React tools that help freelancers verify AI suggestions and students explore machine learning predictions.",
  heroDescription:
    "I build React interfaces that help people check AI suggestions and understand algorithms. I led the team behind BriefReady, a tool for turning unclear client requests into project briefs.",
  story: {
    engineeringDecision:
      "In BriefReady, Gemini suggestions stay reviewable beside the original client message. Freelancers can compare a proposed requirement with its source before accepting it; AI output is a suggestion, not a client commitment.",
    leadershipLesson:
      "Leading a five-person team taught me to make ambiguous decisions discussable early: name the open question, agree what evidence would resolve it, and keep the next step clear.",
    currentLearning:
      "I’m currently building depth in frontend engineering and applied AI—especially accessible interaction, Motion and GSAP, and testing interfaces where AI suggestions need human review.",
  },
  location: "Bhubaneswar, Odisha, India",
  email: "vk1991498@gmail.com",
  website: "https://vinitdev.cv",
  github: "https://github.com/vinit-kumar-011",
  linkedin: "https://www.linkedin.com/in/vinit-kumar-smd011/",
  education: {
    institution: "Institute of Technical Education and Research (ITER), Siksha 'O' Anusandhan (SOA)",
    degree: "B.Tech in Computer Science and Engineering",
    expectedGraduation: "August 2029",
    firstYearCgpa: "9.48",
  },
  skills: [
    { category: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL", "HTML", "CSS"] },
    { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Motion", "GSAP", "responsive web design"] },
    { category: "Backend and AI", items: ["FastAPI", "REST APIs", "PostgreSQL", "Supabase", "SQLAlchemy", "Gemini API"] },
    { category: "Testing and tools", items: ["Vitest", "Playwright", "pytest", "Git", "GitHub Actions", "Vercel"] },
  ],
  projects: [
    {
      id: "briefready",
      name: "BriefReady",
      role: "Team Lead and Product Architect, CodeEncoders",
      date: "December 2026",
      stack: ["Next.js", "React", "TypeScript", "Gemini API"],
      contributions: [
        "Led a five-person team building a tool that helps freelancers turn vague client requests into clarification questions and editable project briefs.",
        "Integrated Gemini suggestions into a Next.js workspace so freelancers can compare each proposed requirement with the original client message before accepting it.",
        "Added 10 regression tests to catch stale client responses, reject unsupported decisions, and verify brief exports preserve Unicode text and section order.",
        "Built a six-card product tour with swipe gestures, keyboard navigation, and reduced-motion support.",
      ],
      repo: "https://github.com/vinit-kumar-011/BriefReady",
      caseStudy: "/projects/briefready",
    },
    {
      id: "engineering-lab",
      name: "Engineering Lab and Portfolio",
      role: "Frontend engineering",
      date: "December 2026",
      stack: ["Next.js", "React", "TypeScript"],
      contributions: [
        "Implemented a k-nearest neighbors (KNN) classifier in TypeScript. Users can vary k, switch between Euclidean and Manhattan distance, and see how decision boundaries change.",
        "Visualized five sorting algorithms with step-by-step playback and live comparison and swap counts.",
        "Cut the combined size of three homepage images from about 590 KB to 76 KB in local tests by serving responsive AVIF and WebP images through Next.js.",
        "Automated type checks, algorithm tests, and Playwright browser tests with GitHub Actions.",
      ],
      repo: "https://github.com/vinit-kumar-011/vinit-portfolio/pull/2",
      caseStudy: "/lab",
    },
    {
      id: "shramik",
      name: "SHRAMIK",
      role: "API contracts and FastAPI request tracing",
      date: "October 2026",
      stack: ["Python", "FastAPI", "pytest"],
      contributions: [
        "Defined REST API contracts so the dashboard and forecasting tools could distinguish official labour-market figures from sample data.",
        "Implemented request tracing and consistent error responses in FastAPI. Wrote four tests with pytest covering service health, missing routes, and request ID handling.",
      ],
      repo: "https://github.com/vinit-kumar-011/SHRAMIK",
      caseStudy: "/projects/shramik",
    },
    {
      id: "polarlog",
      name: "PolarLog",
      role: "Frontend redesign, Smart India Hackathon",
      date: "September 2026",
      stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      contributions: [
        "Redesigned the interface for a polar logistics prototype that tracks cargo, shipments, and inventory across research stations.",
      ],
      repo: "https://github.com/vinit-kumar-011/PolarLog",
      caseStudy: "/projects/polarlog",
    },
  ],
} as const;

export type ResumeProfile = typeof resumeProfile;

/**
 * Verified technology list. The hero strip shows `heroStack`; the "+ more"
 * control reveals `extendedSkills`. Only technologies confirmed in the project
 * specification belong here — extend as the skill set is confirmed.
 */

export type StackIcon =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "python"
  | "database"
  | "ml";

export type SkillItem = {
  id: string;
  label: string;
  icon: StackIcon;
};

export const heroStack: SkillItem[] = [
  { id: "react", label: "React", icon: "react" },
  { id: "nextjs", label: "Next.js", icon: "nextjs" },
  { id: "typescript", label: "TypeScript", icon: "typescript" },
  { id: "javascript", label: "JavaScript", icon: "javascript" },
  { id: "python", label: "Python", icon: "python" },
  { id: "databases", label: "SQL & Databases", icon: "database" },
  { id: "ml", label: "Machine Learning", icon: "ml" },
];

export const extendedSkills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript"] },
  { group: "Backend", items: ["Node.js", "SQL & Databases"] },
  { group: "AI / ML", items: ["Python", "Machine Learning"] },
];

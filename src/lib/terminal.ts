/**
 * Read-only terminal command processor.
 *
 * Every command is answered from local portfolio data. Nothing is evaluated,
 * executed or sent over the network — the "shell" is a fixed dispatch table.
 */
import { personal } from "@/config/personal";
import { resumeProfile } from "@/data/resume";
import { featuredProjects } from "@/data/projects";
import { extendedSkills } from "@/data/skills";
import { experiments } from "@/data/experiments";

export type TerminalTheme = "dark" | "light";

export type TerminalContext = {
  theme: TerminalTheme;
};

export type TerminalResult = {
  lines: string[];
  clear?: boolean;
  theme?: TerminalTheme;
  easterEgg?: "konami" | "matrix";
};

const DIVIDER = "────────────────────────────────────────";

export function runTerminalCommand(rawInput: string, ctx: TerminalContext): TerminalResult {
  const input = rawInput.trim();
  if (!input) return { lines: [] };

  const [command, ...args] = input.split(/\s+/);
  const name = command.toLowerCase();

  switch (name) {
    case "help":
      return {
        lines: [
          "Available commands:",
          "  about          Who this portfolio belongs to",
          "  whoami         Who is answering this terminal",
          "  skills         Confirmed technology list",
          "  projects       Selected projects and their real maturity",
          "  socials        Verified public profiles",
          "  resume         HTML résumé and PDF download links",
          "  lab            Experiments living on /lab",
          "  theme          theme dark · theme light",
          "  echo <text>    Print text back",
          "  date           Today's date",
          "  history        Commands you have typed here",
          "  clear          Clear the terminal",
          "  help           This list",
          "",
          "Anything else is politely refused. This terminal is read-only.",
        ],
      };

    case "about":
      return {
        lines: [
          `${personal.name} — ${personal.role}`,
          personal.description,
          `Based in ${personal.location}.`,
        ],
      };

    case "whoami":
      return { lines: [personal.name, personal.role] };

    case "skills":
      return {
        lines: extendedSkills.map(
          (group) => `${group.group.padEnd(10)} ${group.items.join(", ")}`,
        ),
      };

    case "projects":
      return {
        lines: [
          ...featuredProjects.flatMap((project) => [
            `${project.name}  ·  ${project.category}`,
            `  ${project.maturity}`,
            "",
          ]),
        ],
      };

    case "socials":
      return {
        lines: personal.socials.map((social) => `${social.label.padEnd(8)} ${social.url}`),
      };

    case "resume":
    case "cv":
      return {
        lines: [
          `${personal.name} — ${personal.role}`,
          `HTML résumé: ${personal.resumeUrl}`,
          `PDF download: ${personal.resumePdfUrl}`,
          `Contact: ${personal.email}`,
        ],
      };

    case "lab":
    case "experiments":
      return {
        lines: [
          "Live experiments on /lab:",
          ...experiments.map((experiment) => `  ${experiment.title.padEnd(20)} ${experiment.link}`),
        ],
      };

    case "theme": {
      const next = args[0]?.toLowerCase();
      if (next === "dark" || next === "light") {
        return { lines: [`Theme set to ${next}.`], theme: next };
      }
      return {
        lines: [`Usage: theme dark · theme light (currently ${ctx.theme}).`],
      };
    }

    case "echo":
      return { lines: [args.join(" ")] };

    case "date":
      return {
        lines: [
          new Intl.DateTimeFormat("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          }).format(new Date()),
        ],
      };

    case "clear":
      return { lines: [], clear: true };

    case "ls":
      return {
        lines: ["portfolio/   projects/   lab/   about/   contact/", "resume.txt"],
      };

    case "cat":
      return {
        lines: args[0] === "resume.txt"
          ? [
              `${personal.name} — ${personal.role}`,
              `Education: ${personal.education} · expected ${resumeProfile.education.expectedGraduation}`,
              `HTML résumé: ${personal.resumeUrl}`,
              `Download PDF: ${personal.resumePdfUrl}`,
              `Email: ${personal.email}`,
            ]
          : [`cat: ${args[0] ?? ""}: no such file in this playground.`],
      };

    case "sudo":
      return { lines: ["Nice try. This terminal is read-only — no superuser, no side effects."] };

    case "rm":
      return { lines: ["rm: permission denied (permanently). Nothing here can be deleted."] };

    case "exit":
      return { lines: ["There is no escape — this is a website, not a shell."] };

    case "hello":
    case "hi":
      return { lines: [`Hello from ${personal.name}. Try 'help' to see what this terminal knows.`] };

    case "42":
      return { lines: ["The answer to life, the universe and everything."] };

    case "matrix":
      return {
        easterEgg: "matrix",
        lines: Array.from({ length: 6 }, () =>
          Array.from({ length: 42 }, () => (Math.random() > 0.5 ? "1" : "0")).join(""),
        ),
      };

    case "konami":
      return {
        easterEgg: "konami",
        lines: ["↑ ↑ ↓ ↓ ← → ← → B A", "You already know the code. Nice fingers."],
      };

    default:
      return {
        lines: [`command not found: ${name}`, "Type 'help' for the list of real commands."],
      };
  }
}

export const TERMINAL_BANNER = [
  DIVIDER,
  `${personal.wordmark} developer terminal`,
  "Read-only playground · type 'help' to begin",
  DIVIDER,
];

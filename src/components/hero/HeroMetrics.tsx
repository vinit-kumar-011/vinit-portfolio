import { ArrowUpRight, BrainCircuit } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { resumeProfile } from "@/data/resume";

const links = [
  {
    label: "BriefReady case study",
    href: resumeProfile.projects.find((project) => project.id === "briefready")!.caseStudy,
    icon: ArrowUpRight,
    external: false,
  },
  {
    label: "Try the KNN demo",
    href: "/lab#knn-playground",
    icon: BrainCircuit,
    external: false,
  },
  {
    label: "GitHub profile",
    href: resumeProfile.github,
    icon: GithubIcon,
    external: true,
  },
];

/** Small, useful destinations replace uninformative vanity statistics. */
export function HeroMetrics() {
  return (
    <nav aria-label="Featured destinations" data-entrance="metrics" className="flex flex-wrap gap-x-5 gap-y-2.5">
      {links.map(({ label, href, icon: Icon, external }) => (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="inline-flex min-h-10 items-center gap-2 rounded-full text-[0.8125rem] font-semibold text-ink-soft transition-colors hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame"
        >
          <Icon className="h-4 w-4 text-flame" aria-hidden="true" />
          {label}
        </a>
      ))}
    </nav>
  );
}

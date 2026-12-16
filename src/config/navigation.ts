export type NavLink = {
  label: string;
  href: string;
  /** Only enabled links are real destinations; others render as disabled
   *  labels until their sections exist (never fake anchors). */
  enabled: boolean;
  /** Compact desktop nav shows a subset; Expertise + GitHub live in the
   *  command palette and footer navigation. */
  showInNav: boolean;
};

export type PageSection = {
  id: string;
  label: string;
  /** Short index label shown in the hero progress indicator. */
  index: string;
};

/** Primary navigation shown in the navbar, mobile menu, palette and footer. */
export const navLinks: NavLink[] = [
  { label: "Home", href: "#home", enabled: true, showInNav: true },
  { label: "Work", href: "#work", enabled: true, showInNav: true },
  { label: "Expertise", href: "#expertise", enabled: true, showInNav: false },
  { label: "About", href: "#about", enabled: true, showInNav: true },
  { label: "Journey", href: "#journey", enabled: true, showInNav: true },
  { label: "Lab", href: "#lab", enabled: true, showInNav: true },
  { label: "GitHub", href: "#github", enabled: true, showInNav: false },
  { label: "Contact", href: "#contact", enabled: true, showInNav: true },
  { label: "Writing", href: "#writing", enabled: false, showInNav: false },
];

/**
 * Sections actually rendered on the homepage. The hero progress indicator
 * and scroll-spy read this registry — it must always reflect reality.
 * The global footer is not an independent content section.
 */
export const pageSections: PageSection[] = [
  { id: "home", label: "Home", index: "01" },
  { id: "work", label: "Work", index: "02" },
  { id: "expertise", label: "Expertise", index: "03" },
  { id: "about", label: "About", index: "04" },
  { id: "journey", label: "Journey", index: "05" },
  { id: "lab", label: "Lab", index: "06" },
  { id: "github", label: "Activity", index: "07" },
  { id: "contact", label: "Contact", index: "08" },
];

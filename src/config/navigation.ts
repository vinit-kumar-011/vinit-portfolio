export type NavLink = {
  label: string;
  href: string;
  /** Only enabled links are destinations; unavailable entries stay non-interactive. */
  enabled: boolean;
  /** Visible in the compact desktop navigation. */
  showInNav: boolean;
  /** Homepage section represented by this entry, when applicable. */
  sectionId?: string;
};

export type PageSection = {
  id: string;
  label: string;
  index: string;
};

/** Primary navigation: dedicated editorial pages plus selected homepage anchors. */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/", enabled: true, showInNav: true, sectionId: "home" },
  { label: "Work", href: "/#work", enabled: true, showInNav: true, sectionId: "work" },
  { label: "Projects", href: "/projects", enabled: true, showInNav: true },
  { label: "Expertise", href: "/#expertise", enabled: true, showInNav: false, sectionId: "expertise" },
  { label: "About", href: "/about", enabled: true, showInNav: true, sectionId: "about" },
  { label: "Journey", href: "/#journey", enabled: true, showInNav: true, sectionId: "journey" },
  { label: "Lab", href: "/#lab", enabled: true, showInNav: true, sectionId: "lab" },
  { label: "GitHub", href: "/#github", enabled: true, showInNav: false, sectionId: "github" },
  { label: "Contact", href: "/contact", enabled: true, showInNav: true, sectionId: "contact" },
  { label: "Writing", href: "/writing", enabled: false, showInNav: false },
];

/** Homepage-only section anchors. These resolve from every route via /#id. */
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

export function homepageSectionHref(id: string) {
  return `/#${id}`;
}

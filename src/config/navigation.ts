export type NavLink = {
  label: string;
  href: string;
  enabled: boolean;
  /** Show in the compact desktop and mobile primary navigation. */
  showInNav: boolean;
  /** Homepage anchor represented by this entry, when applicable. */
  sectionId?: string;
};

export type PageSection = {
  id: string;
  label: string;
  index: string;
};

/** Primary navigation stays focused on the five recruiter destinations. */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/", enabled: true, showInNav: true, sectionId: "home" },
  { label: "Projects", href: "/projects", enabled: true, showInNav: true },
  { label: "Lab", href: "/lab", enabled: true, showInNav: true, sectionId: "lab" },
  { label: "About", href: "/about", enabled: true, showInNav: true, sectionId: "about" },
  { label: "Contact", href: "/contact", enabled: true, showInNav: true, sectionId: "contact" },
];

/** Homepage anchors used by the footer, palette, scroll spy and hero progress. */
export const pageSections: PageSection[] = [
  { id: "home", label: "Home", index: "01" },
  { id: "work", label: "Work", index: "02" },
  { id: "lab", label: "Lab", index: "03" },
  { id: "about", label: "About", index: "04" },
  { id: "expertise", label: "Skills", index: "05" },
  { id: "journey", label: "Journey", index: "06" },
  { id: "github", label: "GitHub activity", index: "07" },
  { id: "contact", label: "Contact", index: "08" },
];

export function homepageSectionHref(id: string) {
  return `/#${id}`;
}

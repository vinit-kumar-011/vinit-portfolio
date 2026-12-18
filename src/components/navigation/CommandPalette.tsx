"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTheme } from "next-themes";
import { usePathname, useRouter } from "next/navigation";
import { navLinks, pageSections } from "@/config/navigation";
import { personal } from "@/config/personal";
import { cn } from "@/lib/utils";
import { Moon, Search, Sun } from "lucide-react";

type PaletteEntry = {
  id: string;
  label: string;
  hint: string;
  group: "Sections" | "Pages" | "Appearance";
  keywords: string;
  icon: ReactNode;
  run: () => void;
};

function sectionIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="2.5" y="2.5" width="11" height="11" rx="2" />
      <path d="M5 6h6M5 8.5h4" strokeLinecap="round" />
    </svg>
  );
}

function matches(entry: PaletteEntry, query: string): boolean {
  if (!query) return true;
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [entry.label, entry.hint, entry.keywords].some((field) =>
    field.toLowerCase().includes(needle),
  );
}

function rank(entry: PaletteEntry, query: string): number {
  if (!query.trim()) return 0;
  const needle = query.trim().toLowerCase();
  if (entry.label.toLowerCase().startsWith(needle)) return 0;
  if (entry.label.toLowerCase().includes(needle)) return 1;
  if (entry.hint.toLowerCase().includes(needle)) return 2;
  return 3;
}

/**
 * Command palette (⌘K / Ctrl+K). Type to filter every section, page and
 * appearance action; arrow keys move the active entry, Enter activates it,
 * Escape clears and dismisses, and focus is restored to the invoking control
 * on close.
 */
export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  // Reset on open (render-phase reset), so the palette always starts clean.
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setActiveIndex(0);
      setQuery("");
    }
  }

  const sectionEntries: PaletteEntry[] = pageSections.map((section) => ({
    id: `section-${section.id}`,
    label: navLinks.find((link) => link.sectionId === section.id)?.label ?? section.label,
    hint: `/#${section.id}`,
    group: "Sections",
    keywords: `${section.id} ${section.label}`,
    icon: sectionIcon(),
    run: () => {
      onClose();
      if (pathname === "/") {
        window.location.hash = `#${section.id}`;
      } else {
        router.push(`/#${section.id}`);
      }
    },
  }));

  const pageEntries: PaletteEntry[] = navLinks
    .filter((link) => link.enabled && !link.href.includes("#") && link.href !== "/")
    .map((link) => ({
      id: `page-${link.href}`,
      label: link.label,
      hint: link.href,
      group: "Pages",
      keywords: `${link.label} ${link.href}`,
      icon: sectionIcon(),
      run: () => {
        onClose();
        router.push(link.href);
      },
    }));

  const resumeEntries: PaletteEntry[] = [
    {
      id: "resume-view",
      label: "View résumé",
      hint: personal.resumeUrl,
      group: "Pages",
      keywords: "resume résumé CV curriculum vitae recruiter HTML",
      icon: sectionIcon(),
      run: () => {
        onClose();
        router.push(personal.resumeUrl);
      },
    },
    {
      id: "resume-download",
      label: "Download résumé (PDF)",
      hint: "PDF download",
      group: "Pages",
      keywords: "resume résumé CV curriculum vitae PDF download",
      icon: sectionIcon(),
      run: () => {
        const link = document.createElement("a");
        link.href = personal.resumePdfUrl;
        link.download = "Vinit_Kumar_Resume.pdf";
        document.body.append(link);
        link.click();
        link.remove();
        onClose();
      },
    },
  ];

  const actionEntries: PaletteEntry[] = [
    {
      id: "theme-dark",
      label: "Dark theme",
      hint: "Appearance",
      group: "Appearance",
      keywords: "dark theme appearance mode",
      icon: <Moon className="h-3.5 w-3.5" />,
      run: () => {
        setTheme("dark");
        onClose();
      },
    },
    {
      id: "theme-light",
      label: "Light theme",
      hint: "Appearance",
      group: "Appearance",
      keywords: "light theme appearance mode",
      icon: <Sun className="h-3.5 w-3.5" />,
      run: () => {
        setTheme("light");
        onClose();
      },
    },
    {
      id: "system-theme",
      label: "System theme",
      hint: "Appearance",
      group: "Appearance",
      keywords: "system theme appearance auto",
      icon: <Moon className="h-3.5 w-3.5" />,
      run: () => {
        setTheme("system");
        onClose();
      },
    },
  ];

  const allEntries = [...sectionEntries, ...pageEntries, ...resumeEntries, ...actionEntries];

  const visibleEntries = allEntries
    .map((entry) => ({ entry, rank: rank(entry, query) }))
    .filter(({ entry }) => matches(entry, query))
    .sort((a, b) => a.rank - b.rank)
    .map(({ entry }) => entry);

  // Tasteful Easter egg: typing the magic word surfaces a hidden action.
  const easterEggVisible = /konami|cheat|secret|↑↑|^42$/i.test(query);
  const entries: PaletteEntry[] = easterEggVisible
    ? [
        {
          id: "easter-egg",
          label: "Activate the Konami code",
          hint: "↑ ↑ ↓ ↓ ← → ← → B A",
          group: "Appearance",
          keywords: "konami cheat secret",
          icon: <Search className="h-3.5 w-3.5" />,
          run: () => {
            window.dispatchEvent(new CustomEvent("vinit:easter-egg", { detail: { source: "palette" } }));
            onClose();
          },
        },
        ...visibleEntries,
      ]
    : visibleEntries;

  // Focus management: remember the invoking element, move focus into the
  // search field, restore it on dismissal.
  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => {
      cancelAnimationFrame(raf);
      restoreFocusRef.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    const node = listRef.current?.querySelector(`[data-index="${activeIndex}"]`);
    node?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const onSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % Math.max(entries.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + Math.max(entries.length, 1)) % Math.max(entries.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      entries[activeIndex]?.run();
    }
  };

  const groups: Array<"Sections" | "Pages" | "Appearance"> = ["Sections", "Pages", "Appearance"];

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[16vh]" role="presentation">
      <button
        type="button"
        aria-label="Close command palette"
        className="absolute inset-0 cursor-default bg-black/45"
        onClick={onClose}
        tabIndex={-1}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)]"
        style={{
          background: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          backdropFilter: "blur(28px)",
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            onClose();
          } else if (e.key === "Tab") {
            const focusables = e.currentTarget.querySelectorAll<HTMLElement>(
              'button:not([disabled]):not([tabindex="-1"]), a[href], input, [tabindex="0"]',
            );
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last?.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first?.focus();
            }
          }
        }}
      >
        <div className="flex items-center gap-2.5 border-b px-4 py-3" style={{ borderColor: "var(--glass-border)" }}>
          <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onSearchKeyDown}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={
              entries[activeIndex] ? `palette-option-${entries[activeIndex].id}` : undefined
            }
            aria-label="Search actions"
            placeholder="Search sections, pages and actions…"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-[0.9375rem] text-ink outline-none placeholder:text-ink-muted"
          />
          <kbd className="font-mono text-[0.625rem] text-ink-soft" aria-hidden="true">esc</kbd>
        </div>

        <div
          ref={listRef}
          id="palette-list"
          role="listbox"
          aria-label="Command palette actions"
          className="max-h-[58vh] overflow-y-auto p-2 outline-none"
        >
          {entries.length === 0 && (
            <p className="px-3 py-6 text-center text-[0.875rem] text-ink-muted">
              No actions match “{query}”.
            </p>
          )}

          {groups.map((group) => {
            const groupEntries = entries.filter((entry) => entry.group === group);
            if (groupEntries.length === 0) return null;
            return (
              <div key={group}>
                <p className="px-3 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  {group}
                </p>
                {groupEntries.map((entry) => {
                  const index = entries.indexOf(entry);
                  return (
                    <button
                      key={entry.id}
                      id={`palette-option-${entry.id}`}
                      type="button"
                      role="option"
                      tabIndex={-1}
                      aria-selected={index === activeIndex}
                      data-index={index}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => entry.run()}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[0.9375rem]",
                        index === activeIndex ? "bg-white/10 text-ink" : "text-ink-soft",
                      )}
                    >
                      {entry.icon}
                      <span className="flex-1">{entry.label}</span>
                      <span className="font-mono text-[0.625rem] text-ink-muted">{entry.hint}</span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2.5 text-[0.6875rem] text-ink-muted"
          style={{ borderColor: "var(--glass-border)" }}
        >
          <span>↑ ↓ to move · Enter to select · Esc to close</span>
          <span aria-hidden="true">
            {theme ? `Theme: ${theme}` : ""} · {personal.wordmark}
          </span>
        </div>
      </div>
    </div>
  );
}

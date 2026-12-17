"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTheme } from "next-themes";
import { usePathname, useRouter } from "next/navigation";
import { navLinks, pageSections } from "@/config/navigation";
import { personal } from "@/config/personal";
import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";

type PaletteEntry = {
  id: string;
  label: string;
  hint: string;
  icon: ReactNode;
  run: () => void;
  section?: boolean;
};

function sectionIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="2.5" y="2.5" width="11" height="11" rx="2" />
      <path d="M5 6h6M5 8.5h4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Command palette (⌘K / Ctrl+K). Full keyboard support: arrow keys move the
 * active entry, Enter activates it, Escape dismisses, and focus is restored
 * to the invoking control on close. Section links cover every rendered
 * homepage section; appearance controls complete the actions group.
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
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  // Adjust state on open (render-phase reset), so the active entry always
  // starts at the top of the list when the palette reopens.
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setActiveIndex(0);
  }

  const sectionEntries: PaletteEntry[] = pageSections.map((section) => ({
    id: `section-${section.id}`,
    label: navLinks.find((link) => link.sectionId === section.id)?.label ?? section.label,
    hint: `/#${section.id}`,
    icon: sectionIcon(),
    section: true,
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
      icon: sectionIcon(),
      run: () => {
        onClose();
        router.push(link.href);
      },
    }));

  const actionEntries: PaletteEntry[] = [
    {
      id: "theme-dark",
      label: "Dark theme",
      hint: "Appearance",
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
      icon: <Moon className="h-3.5 w-3.5" />,
      run: () => {
        setTheme("system");
        onClose();
      },
    },
  ];

  const entries: PaletteEntry[] = [...sectionEntries, ...pageEntries, ...actionEntries];

  // Focus management: remember the invoking element, move focus into the
  // palette, restore it on dismissal.
  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => {
      listRef.current?.focus();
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
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((i) => (i + 1) % entries.length);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((i) => (i - 1 + entries.length) % entries.length);
          } else if (e.key === "Enter") {
            e.preventDefault();
            entries[activeIndex]?.run();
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
        <div
          ref={listRef}
          tabIndex={0}
          role="listbox"
          aria-label="Command palette actions"
          aria-activedescendant={entries[activeIndex] ? `palette-option-${entries[activeIndex].id}` : undefined}
          className="max-h-[58vh] overflow-y-auto p-2 outline-none"
        >
          <p className="px-3 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Sections
          </p>
          {sectionEntries.map((entry, index) => (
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
          ))}
          <p className="px-3 pb-1 pt-3 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Pages
          </p>
          {pageEntries.map((entry, offset) => {
            const index = sectionEntries.length + offset;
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
          <p className="px-3 pb-1 pt-3 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Appearance
          </p>
          {actionEntries.map((entry, offset) => {
            const index = sectionEntries.length + pageEntries.length + offset;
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

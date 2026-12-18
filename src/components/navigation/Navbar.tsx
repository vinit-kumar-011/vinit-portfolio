"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Search } from "lucide-react";
import { navLinks, pageSections } from "@/config/navigation";
import { personal } from "@/config/personal";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const CommandPalette = dynamic(
  () => import("./CommandPalette").then((module) => module.CommandPalette),
  { ssr: false },
);
const MobileMenu = dynamic(
  () => import("./MobileMenu").then((module) => module.MobileMenu),
  { ssr: false },
);

const subscribePlatform = () => () => {};
const serverShortcut = () => "⌘K";
function platformShortcut() {
  const platform = navigator.platform.toLowerCase();
  return /mac|iphone|ipad|ipod/.test(platform) ? "⌘K" : "Ctrl K";
}

/**
 * Minimal floating navigation. Transparent over the hero, frosted after
 * scrolling. Centre links carry a thin animated active indicator driven by a
 * lightweight IntersectionObserver over the page sections.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);
  const [active, setActive] = useState("home");
  const shortcutLabel = useSyncExternalStore(subscribePlatform, platformShortcut, serverShortcut);
  const pathname = usePathname();
  const openMenu = useCallback(() => {
    setMenuLoaded(true);
    setMenuOpen(true);
  }, []);
  const openPalette = useCallback(() => {
    setPaletteLoaded(true);
    setPaletteOpen(true);
  }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openPalette();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openPalette]);

  // Scroll-spy only observes homepage sections; route links stay active on
  // their dedicated pages and all #section links remain absolute from there.
  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    for (const section of pageSections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <header
        data-entrance="nav"
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled &&
            "border-b backdrop-blur-xl",
        )}
        style={
          scrolled
            ? {
                background: "var(--nav-bg)",
                borderColor: "var(--glass-border)",
              }
            : undefined
        }
      >
        <nav
          aria-label="Primary"
          className="flex h-[4.5rem] items-center justify-between px-[clamp(1.25rem,4.2vw,4.5rem)]"
        >
          <Link
            href="/"
            aria-label={`Return to ${personal.name} homepage`}
            className="text-[1.45rem] font-bold leading-none tracking-tight text-ink"
          >
            {personal.wordmark.slice(0, -1)}
            <span className="text-flame">.</span>
          </Link>

          <ul className="hidden items-center gap-[clamp(1.15rem,2.1vw,2.15rem)] lg:flex">
            {navLinks.filter((link) => link.showInNav).map((link) => {
              const isActive = link.enabled && (
                pathname === "/"
                  ? link.sectionId === active
                  : link.href === pathname
              );
              if (!link.enabled) {
                return (
                  <li key={link.label}>
                    <span
                      aria-disabled="true"
                      title="Arriving in a later stage"
                      className="block cursor-default py-2 text-[0.9375rem] font-medium text-ink-muted/75"
                    >
                      {link.label}
                    </span>
                  </li>
                );
              }
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative block py-2 text-[0.9375rem] font-medium transition-colors duration-200",
                      isActive ? "text-ink" : "text-ink-soft hover:text-ink",
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute -bottom-[0.15rem] left-0 h-[2px] w-full rounded-full bg-flame"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={openPalette}
              className="glass-tile h-10 gap-2 px-3 text-ink-soft hover:text-ink"
              aria-label={`Open command palette ${shortcutLabel}`}
            >
              <Search className="h-[0.95rem] w-[0.95rem]" strokeWidth={2} />
              <kbd className="font-mono text-[0.625rem] text-ink-soft">{shortcutLabel}</kbd>
            </button>

            <ThemeToggle />

            <a
              href={personal.resumeUrl}
              className="hidden h-10 items-center gap-1.5 rounded-full px-[1.2rem] text-[0.875rem] font-semibold text-ink transition-colors duration-300 hover:border-flame hover:text-flame sm:inline-flex"
              style={{
                border: "1px solid color-mix(in srgb, var(--text-primary) 26%, transparent)",
              }}
            >
              Résumé
              <ArrowUpRight className="h-[0.85rem] w-[0.85rem] text-flame" strokeWidth={2.2} />
            </a>

            <button
              type="button"
              onClick={openMenu}
              className="glass-tile h-10 w-10 text-ink lg:hidden"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
            >
              <Menu className="h-[1.15rem] w-[1.15rem]" />
            </button>
          </div>
        </nav>
      </header>

      {menuLoaded && <MobileMenu open={menuOpen} onClose={closeMenu} />}
      {paletteLoaded && <CommandPalette open={paletteOpen} onClose={closePalette} />}
    </>
  );
}

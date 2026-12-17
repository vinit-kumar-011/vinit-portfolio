"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { navLinks } from "@/config/navigation";
import { personal } from "@/config/personal";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

/** Full-screen animated menu overlay for compact viewports. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const invokingElementRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    invokingElementRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = document.querySelector<HTMLElement>("[data-mobile-menu]");
      const focusables = dialog?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      requestAnimationFrame(() => invokingElementRef.current?.focus());
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      className={cn(
        "fixed inset-0 z-[100] transition-opacity duration-300 lg:hidden",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
      role={open ? "dialog" : undefined}
      aria-modal={open ? "true" : undefined}
      aria-hidden={!open}
      inert={!open}
      data-mobile-menu
      aria-label="Menu"
    >
      <div className="absolute inset-0" style={{ background: "var(--bg)" }} />
      <div className="relative flex h-full flex-col px-[clamp(1.25rem,6vw,2.5rem)] pb-10 pt-6">
        <div className="flex items-center justify-between">
          <span className="text-[1.35rem] font-bold tracking-tight text-ink">
            {personal.wordmark.slice(0, -1)}
            <span className="text-flame">.</span>
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="glass-tile h-10 w-10 text-ink"
            aria-label="Close menu"
          >
            <X className="h-[1.15rem] w-[1.15rem]" />
          </button>
        </div>

        <ul className="mt-[clamp(2.5rem,9vh,5rem)] flex flex-col gap-[clamp(0.75rem,2.2vh,1.45rem)]">
          {navLinks.filter((link) => link.showInNav).map((link, i) => (
            <li key={link.label}>
              {link.enabled ? (
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block font-serif text-[clamp(2rem,8vw,2.9rem)] italic leading-tight text-ink transition-colors hover:text-flame"
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  {link.label}
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  title="Arriving in a later stage"
                  className="block cursor-default font-serif text-[clamp(2rem,8vw,2.9rem)] italic leading-tight text-ink-muted/70"
                >
                  {link.label}
                </span>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <a
            href={personal.resumeUrl}
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[0.9375rem] font-semibold"
            style={{ background: "var(--grad-flame)", color: "var(--btn-primary-text)" }}
          >
            Résumé
            <ArrowUpRight className="h-[0.95rem] w-[0.95rem]" strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </div>
  );
}

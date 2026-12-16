"use client";

import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { flushSync } from "react-dom";
import { useMounted } from "@/hooks/useMounted";

/**
 * Appearance control: dark → light → system. The preference persists across
 * visits (next-themes). A View Transition circular reveal expands from the
 * toggle on supporting browsers; reduced motion and older browsers fall back
 * to the instant switch.
 */
export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useMounted();

  const next = theme === "dark" ? "light" : theme === "light" ? "system" : "dark";
  const label = mounted
    ? `Switch appearance (current: ${theme ?? "dark"})`
    : "Switch appearance";

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTransition = (
      document as Document & {
        startViewTransition?: (callback: () => void) => { finished: Promise<void> };
      }
    ).startViewTransition;

    if (reduced || typeof startTransition !== "function") {
      setTheme(next);
      return;
    }

    // Circular reveal origin = the toggle button.
    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy),
    );
    const root = document.documentElement;
    root.style.setProperty("--vt-x", `${cx}px`);
    root.style.setProperty("--vt-y", `${cy}px`);
    root.style.setProperty("--vt-r", `${maxR}px`);

    // The transition callback must leave the DOM in the NEW theme before the
    // browser snapshots it: flushSync commits next-themes' update, and the
    // class swap is applied deterministically for the snapshot.
    startTransition.call(document, () => {
      flushSync(() => setTheme(next));
      const resolved =
        next === "system"
          ? window.matchMedia("(prefers-color-scheme: light)").matches
            ? "light"
            : "dark"
          : next;
      root.classList.remove("light", "dark");
      root.classList.add(resolved);
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="glass-tile h-10 w-10 rounded-full text-flame"
      aria-label={label}
      title={label}
    >
      {!mounted ? (
        <Sun className="h-[1.05rem] w-[1.05rem]" />
      ) : theme === "system" ? (
        <Monitor className="h-[1.05rem] w-[1.05rem]" />
      ) : resolvedTheme === "light" ? (
        <Moon className="h-[1.05rem] w-[1.05rem]" />
      ) : (
        <Sun className="h-[1.05rem] w-[1.05rem]" />
      )}
    </button>
  );
}

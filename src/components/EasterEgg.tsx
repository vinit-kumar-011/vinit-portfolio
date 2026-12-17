"use client";

import { useCallback, useEffect, useState } from "react";
import { useKonamiCode } from "@/hooks/useKonamiCode";

const MESSAGES: Record<string, string> = {
  konami: "Achievement unlocked — curious fingers.",
  palette: "Achievement unlocked — you found a hidden command.",
  terminal: "Achievement unlocked — you found a hidden command.",
};

/**
 * Tasteful, one-per-session Easter egg toast. Triggered by the Konami code
 * anywhere on the page or by the hidden palette / terminal commands.
 */
export function EasterEgg() {
  const [message, setMessage] = useState<string | null>(null);

  const unlock = useCallback((source: string) => {
    setMessage(MESSAGES[source] ?? MESSAGES.konami);
  }, []);

  useKonamiCode(() => unlock("konami"));

  useEffect(() => {
    const onEvent = (event: Event) => {
      const detail = (event as CustomEvent<{ source?: string }>).detail;
      unlock(detail?.source ?? "konami");
    };
    window.addEventListener("vinit:easter-egg", onEvent);
    return () => window.removeEventListener("vinit:easter-egg", onEvent);
  }, [unlock]);

  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(() => setMessage(null), 6000);
    return () => window.clearTimeout(id);
  }, [message]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-[110] max-w-[19rem] rounded-2xl border px-4 py-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]"
      style={{
        background: "var(--glass-fill-strong)",
        borderColor: "color-mix(in srgb, var(--flame) 40%, var(--glass-border))",
        backdropFilter: "blur(20px)",
      }}
    >
      <p className="text-[0.8125rem] font-semibold text-ink">{message}</p>
      <p className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-ink-muted">
        ↑ ↑ ↓ ↓ ← → ← → B A
      </p>
    </div>
  );
}

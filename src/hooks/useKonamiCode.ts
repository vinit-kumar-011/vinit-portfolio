"use client";

import { useEffect } from "react";

const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable
  );
}

/** Fires once when the classic cheat-code sequence is typed on the page. */
export function useKonamiCode(onUnlock: () => void): void {
  useEffect(() => {
    let index = 0;

    const onKey = (event: KeyboardEvent) => {
      if (isEditable(event.target)) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      index = key === SEQUENCE[index] ? index + 1 : key === SEQUENCE[0] ? 1 : 0;
      if (index === SEQUENCE.length) {
        index = 0;
        onUnlock();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onUnlock]);
}

"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { personal } from "@/config/personal";

/** Mailto plus an explicit, keyboard-operable copy control and live feedback. */
export function EmailActions({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState("");

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        setStatus("Clipboard access is unavailable. Select the address to copy it.");
        return;
      }
      await navigator.clipboard.writeText(personal.email);
      setStatus("Email address copied to clipboard.");
    } catch {
      setStatus("Could not access the clipboard. Select the address to copy it.");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={`mailto:${personal.email}`}
        className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border px-5 font-semibold text-ink transition-colors hover:border-flame hover:text-flame ${compact ? "text-sm" : "text-[0.9375rem]"}`}
        style={{ borderColor: "var(--editorial-border)" }}
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        {personal.email}
      </a>
      <button
        type="button"
        onClick={copyEmail}
        aria-describedby="email-copy-status"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-flame hover:text-flame"
        style={{ borderColor: "var(--editorial-border)" }}
      >
        {status.startsWith("Email address copied") ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
        {status.startsWith("Email address copied") ? "Copied" : "Copy email"}
      </button>
      <span id="email-copy-status" className="sr-only" role="status" aria-live="polite">
        {status}
      </span>
    </div>
  );
}

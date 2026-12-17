"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useTheme } from "next-themes";
import { TERMINAL_BANNER, runTerminalCommand } from "@/lib/terminal";
import { SectionReveal } from "@/components/motion/SectionReveal";

type LineKind = "input" | "output";

type Line = {
  id: number;
  text: string;
  kind: LineKind;
};

/** Clickable starting points — the same commands the input accepts. */
const SUGGESTIONS = ["help", "whoami", "projects", "skills"] as const;

export function DevTerminal() {
  const { theme, setTheme } = useTheme();
  const idRef = useRef(TERMINAL_BANNER.length);
  const [lines, setLines] = useState<Line[]>(() =>
    TERMINAL_BANNER.map((text, index) => ({
      id: index + 1,
      text,
      kind: "output" as LineKind,
    })),
  );
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTo({ top: node.scrollHeight });
  }, [lines]);

  /** Run one command: shared by the input form and the suggestion buttons. */
  const runCommand = (raw: string) => {
    const input = raw.trim();
    if (!input) return;

    const result =
      input.toLowerCase() === "history"
        ? { lines: ["Commands you have typed:", ...history.map((item, index) => `  ${index + 1}  ${item}`)] }
        : runTerminalCommand(input, { theme: theme === "light" ? "light" : "dark" });

    const echoed: Line[] = [
      { id: (idRef.current += 1), text: `$ ${input}`, kind: "input" },
      ...result.lines.map((text) => ({
        id: (idRef.current += 1),
        text,
        kind: "output" as LineKind,
      })),
    ];

    setLines((previous) => (result.clear ? [] : [...previous, ...echoed].slice(-200)));
    if (result.theme) setTheme(result.theme);
    if (result.easterEgg) {
      window.dispatchEvent(new CustomEvent("vinit:easter-egg", { detail: { source: "terminal" } }));
    }
    setHistory((previous) => [...previous, input]);
    setHistoryIndex(null);
    setValue("");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(value);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const index = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(index);
      setValue(history[index]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === null) return;
      const index = historyIndex + 1;
      if (index >= history.length) {
        setHistoryIndex(null);
        setValue("");
      } else {
        setHistoryIndex(index);
        setValue(history[index]);
      }
    }
  };

  return (
    <section id="terminal" aria-labelledby="terminal-title" className="scroll-mt-28">
      <SectionReveal>
        <p className="eyebrow">03 / DEVELOPER TERMINAL</p>
        <h2 id="terminal-title" className="mt-4 text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold leading-tight tracking-[-0.03em] text-ink">
          A terminal that <em className="font-serif font-normal italic text-flame">tells the truth.</em>
        </h2>
        <p className="mt-4 max-w-[40rem] text-[0.9375rem] leading-relaxed text-ink-soft">
          Ask about skills, projects, socials or the Lab. Every answer comes from the same honest data
          as the rest of the portfolio — and a few commands hide small surprises.
        </p>
      </SectionReveal>

      <SectionReveal delay={0.08}>
        <div className="editorial-card mt-8 overflow-hidden">
          <div
            className="flex items-center gap-2 border-b px-4 py-3"
            style={{ borderColor: "var(--editorial-border)" }}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-flame/70" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-gold/70" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent-emerald/70" aria-hidden="true" />
            <span className="ml-2 font-mono text-[0.6875rem] text-ink-muted">vinit@portfolio: ~</span>
            <span className="ml-auto font-mono text-[0.625rem] uppercase tracking-[0.16em] text-ink-muted">
              read-only
            </span>
          </div>

          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className="lab-terminal h-[320px] cursor-text overflow-y-auto p-4 font-mono text-[0.8125rem] leading-relaxed sm:h-[360px]"
          >
            <div role="log" aria-label="Terminal output" aria-live="polite">
              {lines.map((line) => (
                <p
                  key={line.id}
                  className={
                    line.kind === "input" ? "mt-2 text-ink" : "whitespace-pre-wrap text-ink-soft"
                  }
                >
                  {line.text}
                </p>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="Suggested commands">
              {SUGGESTIONS.map((command) => (
                <button
                  key={command}
                  type="button"
                  onClick={() => runCommand(command)}
                  className="lab-button px-2.5 py-1 font-mono text-[0.6875rem]"
                >
                  {command}
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="mt-2 flex items-center gap-2">
              <span className="text-flame" aria-hidden="true">$</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                onKeyDown={onKeyDown}
                aria-label="Terminal command"
                placeholder="type 'help'"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-muted"
              />
            </form>
          </div>
        </div>

        <p className="mt-4 text-[0.75rem] text-ink-muted">
          Read-only playground: commands are answered locally from portfolio data — nothing is executed
          or sent anywhere.
        </p>
      </SectionReveal>
    </section>
  );
}

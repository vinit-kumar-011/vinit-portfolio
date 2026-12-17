"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  generateArray,
  sortAlgorithms,
  sortSteps,
  type SortAlgorithmId,
} from "@/lib/algorithms";
import { SectionReveal } from "@/components/motion/SectionReveal";

const MIN_SIZE = 8;
const MAX_SIZE = 64;

function barColor(opts: {
  index: number;
  compare: number[];
  swap: number[];
  pivot: number | null;
  sorted: boolean;
}): string {
  if (opts.swap.includes(opts.index)) return "var(--flame)";
  if (opts.compare.includes(opts.index)) return "var(--lavender)";
  if (opts.pivot === opts.index) return "var(--gold)";
  if (opts.sorted) return "var(--accent-emerald)";
  return "color-mix(in srgb, var(--text-secondary) 42%, transparent)";
}

export function AlgorithmVisualizer() {
  const reduced = useReducedMotion();
  const [algorithm, setAlgorithm] = useState<SortAlgorithmId>("bubble");
  const [size, setSize] = useState(28);
  const [speed, setSpeed] = useState(6);
  const [seed, setSeed] = useState(7);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const prepared = useMemo(() => {
    const initial = generateArray(size, seed);
    return { initial, frames: [...sortSteps(algorithm, initial)] };
  }, [algorithm, size, seed]);

  /** Changing the algorithm, size or shuffle restarts the run from zero. */
  const resetRun = () => {
    setStepIndex(0);
    setPlaying(false);
  };

  const total = prepared.frames.length;
  const done = stepIndex >= total;
  const current = stepIndex === 0 ? null : prepared.frames[stepIndex - 1];
  const values = current ? current.values : prepared.initial;

  const { comparisons, swaps } = useMemo(() => {
    let compares = 0;
    let exchanges = 0;
    for (let i = 0; i < stepIndex; i += 1) {
      if (prepared.frames[i].compare.length > 0) compares += 1;
      if (prepared.frames[i].swap.length > 0) exchanges += 1;
    }
    return { comparisons: compares, swaps: exchanges };
  }, [prepared, stepIndex]);

  useEffect(() => {
    if (!playing || done) return;
    const delay = 101 - speed * 9;
    const id = window.setTimeout(() => {
      setStepIndex((index) => Math.min(index + 1, total));
    }, reduced ? Math.max(delay, 60) : delay);
    return () => window.clearTimeout(id);
  }, [playing, done, stepIndex, speed, total, reduced]);

  const meta = sortAlgorithms.find((item) => item.id === algorithm) ?? sortAlgorithms[0];

  const togglePlay = () => {
    if (done) {
      setStepIndex(0);
      setPlaying(true);
      return;
    }
    setPlaying((value) => !value);
  };

  const isSortedIndex = (index: number) => {
    if (done) return true;
    if (!current) return false;
    if (current.sortedFrom !== null && index >= current.sortedFrom) return true;
    if (current.sortedUpTo !== null && index <= current.sortedUpTo) return true;
    return false;
  };

  return (
    <section id="algorithm-visualizer" aria-labelledby="algorithm-visualizer-title" className="scroll-mt-28">
      <SectionReveal>
        <p className="eyebrow">01 / ALGORITHM VISUALIZER</p>
        <h2 id="algorithm-visualizer-title" className="mt-4 text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold leading-tight tracking-[-0.03em] text-ink">
          Watch an algorithm <em className="font-serif font-normal italic text-flame">think.</em>
        </h2>
        <p className="mt-4 max-w-[40rem] text-[0.9375rem] leading-relaxed text-ink-soft">
          {meta.description} Every comparison and exchange is a real step — pause and single-step to
          inspect exactly where the algorithm is.
        </p>
      </SectionReveal>

      <SectionReveal delay={0.08}>
        <div className="editorial-card mt-8 p-5 sm:p-7">
          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <label className="flex flex-col gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Algorithm
              <select
                value={algorithm}
                onChange={(event) => {
                  setAlgorithm(event.target.value as SortAlgorithmId);
                  resetRun();
                }}
                className="lab-select"
              >
                {sortAlgorithms.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Bars · {size}
              <input
                type="range"
                min={MIN_SIZE}
                max={MAX_SIZE}
                value={size}
                onChange={(event) => {
                  setSize(Number(event.target.value));
                  resetRun();
                }}
                className="lab-range"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Speed · {speed}
              <input
                type="range"
                min={1}
                max={10}
                value={speed}
                onChange={(event) => setSpeed(Number(event.target.value))}
                className="lab-range"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={togglePlay} className="lab-button lab-button-primary" aria-pressed={playing}>
                {done ? "Replay" : playing ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIndex((index) => Math.min(index + 1, total));
                }}
                disabled={done}
                className="lab-button"
              >
                Step
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIndex(0);
                }}
                disabled={stepIndex === 0}
                className="lab-button"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => {
                  setSeed(Math.floor(Math.random() * 1_000_000_000));
                  resetRun();
                }}
                className="lab-button"
              >
                Shuffle
              </button>
            </div>
          </div>

          <div
            className="mt-7 flex h-[240px] items-end gap-[2px] sm:h-[300px]"
            role="img"
            aria-label={`Sorting visualization with ${size} bars, step ${stepIndex} of ${total}.`}
          >
            {values.map((value, index) => (
              <div
                key={index}
                className="min-w-0 flex-1 rounded-t-[2px]"
                style={{
                  height: `${value}%`,
                  background: barColor({
                    index,
                    compare: current?.compare ?? [],
                    swap: current?.swap ?? [],
                    pivot: current?.pivot ?? null,
                    sorted: isSortedIndex(index),
                  }),
                  transition: reduced ? "none" : "background-color 140ms ease",
                }}
              />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.75rem] text-ink-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "var(--lavender)" }} aria-hidden="true" />
              Comparing
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "var(--flame)" }} aria-hidden="true" />
              Swapping
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "var(--gold)" }} aria-hidden="true" />
              Pivot
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "var(--accent-emerald)" }} aria-hidden="true" />
              Sorted
            </span>
          </div>

          <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-3" style={{ borderColor: "var(--editorial-border)" }}>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">Comparisons</p>
              <p className="mt-1 font-mono text-[1.35rem] text-ink">{comparisons}</p>
            </div>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">Swaps</p>
              <p className="mt-1 font-mono text-[1.35rem] text-ink">{swaps}</p>
            </div>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">Complexity</p>
              <p className="mt-1 font-mono text-[0.8125rem] leading-relaxed text-ink-soft">
                avg {meta.average} · space {meta.space}
              </p>
            </div>
          </div>

          <p className="mt-4 text-[0.75rem] text-ink-muted" role="status" aria-live={playing ? "off" : "polite"}>
            {current ? current.message : `Ready — ${total} steps queued for ${meta.label.toLowerCase()}.`}
          </p>
        </div>
      </SectionReveal>
    </section>
  );
}

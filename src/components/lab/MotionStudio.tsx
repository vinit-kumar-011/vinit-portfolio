"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import {
  buildMotionSnippet,
  clampStudioSettings,
  createStudioTransition,
  defaultStudioSettings,
  STUDIO_LIMITS,
  type StudioEasing,
  type StudioMode,
  type StudioSettings,
} from "@/lib/motion-studio";
import { cn } from "@/lib/utils";

const settingLabels: Array<{
  key: "stiffness" | "damping" | "mass" | "duration";
  label: string;
  description: string;
}> = [
  { key: "stiffness", label: "Stiffness", description: "How strongly the spring pulls toward its target." },
  { key: "damping", label: "Damping", description: "How quickly spring motion settles." },
  { key: "mass", label: "Mass", description: "How much inertia the object carries." },
  { key: "duration", label: "Duration", description: "Time for a tween to complete." },
];

const panelBorder = { borderColor: "var(--editorial-border)" };
const subtleSurface = { backgroundColor: "color-mix(in srgb, var(--text-primary) 4%, var(--surface))" };
const previewSurface = { backgroundColor: "var(--surface)" };

export function MotionStudio() {
  const prefersReducedMotion = useReducedMotion();
  const controls = useAnimationControls();
  const [mode, setMode] = useState<StudioMode>("spring");
  const [settings, setSettings] = useState<StudioSettings>(defaultStudioSettings);
  const [copied, setCopied] = useState(false);
  const [paused, setPaused] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const snippet = useMemo(() => buildMotionSnippet(mode, settings), [mode, settings]);
  const transition = useMemo(() => createStudioTransition(mode, settings, true), [mode, settings]);

  useEffect(() => {
    if (prefersReducedMotion) {
      controls.set({ y: 0, opacity: 1, rotate: 0, scale: 1 });
      return;
    }
    if (paused) {
      controls.stop();
      return;
    }
    void controls.start({
      y: [0, -18],
      opacity: 1,
      rotate: [0, 4],
      scale: 1,
      transition,
    });
  }, [controls, paused, prefersReducedMotion, replayKey, transition]);

  const updateSetting = (key: keyof StudioSettings, value: number | StudioEasing) => {
    setSettings((current) => clampStudioSettings({ ...current, [key]: value }));
  };

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setSettings(defaultStudioSettings());
    setMode("spring");
    setPaused(false);
    setReplayKey((key) => key + 1);
  };

  const changeMode = (option: StudioMode) => {
    setMode(option);
    setPaused(false);
    setReplayKey((key) => key + 1);
  };

  const replay = () => {
    setPaused(false);
    controls.set({ y: 0, opacity: 0, rotate: -4, scale: 0.94 });
    setReplayKey((key) => key + 1);
  };

  return (
    <section
      aria-labelledby="motion-studio-title"
      className="overflow-hidden rounded-3xl border shadow-[0_24px_80px_-50px_rgba(0,0,0,0.45)]"
      style={{ ...panelBorder, backgroundColor: "color-mix(in srgb, var(--surface) 78%, transparent)" }}
    >
      <header className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7" style={panelBorder}>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-flame">Motion Engineering Studio</p>
          <h2 id="motion-studio-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Tune the motion. Inspect the code.</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">
            Adjust the physical model or switch to a timed tween. The preview, transition settings, and copyable snippet stay in sync.
          </p>
        </div>
        <div role="group" className="flex shrink-0 items-center gap-2 rounded-xl border p-1" style={{ ...panelBorder, ...previewSurface }} aria-label="Animation mode">
          {(["spring", "tween"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={mode === option}
              onClick={() => changeMode(option)}
              className={cn(
                "min-h-11 rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame",
                mode === option ? "bg-flame text-canvas" : "text-ink-muted hover:text-ink",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </header>

      <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
        <div className="border-b p-5 sm:p-7 lg:border-b-0 lg:border-r" style={panelBorder}>
          <div
            data-motion-stage
            className="relative overflow-hidden rounded-2xl border"
            style={{
              ...panelBorder,
              ...subtleSurface,
              backgroundImage: "radial-gradient(ellipse at center, color-mix(in srgb, var(--flame) 10%, transparent), transparent 65%)",
            }}
          >
            <div className="absolute left-4 top-4 z-20 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">Live preview</div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-50"
              style={{
                backgroundImage: "linear-gradient(to right, color-mix(in srgb, var(--divider) 55%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--divider) 55%, transparent) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            <div className="relative flex min-h-[340px] items-center justify-center px-4 pb-8 pt-14 sm:min-h-[360px] sm:px-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={replayKey}
                  data-motion-stack
                  initial={prefersReducedMotion ? false : { y: 36, opacity: 0, rotate: -4, scale: 0.94 }}
                  animate={controls}
                  className="relative z-10 w-full max-w-[270px]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-0 left-1 top-3 rotate-[-5deg] rounded-2xl border"
                    style={{
                      borderColor: "color-mix(in srgb, var(--flame) 30%, var(--editorial-border))",
                      backgroundColor: "color-mix(in srgb, var(--surface) 78%, transparent)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-0 left-2 top-5 rotate-[-9deg] rounded-2xl border"
                    style={{
                      borderColor: "color-mix(in srgb, var(--flame) 22%, var(--editorial-border))",
                      backgroundColor: "color-mix(in srgb, var(--surface) 84%, transparent)",
                    }}
                  />
                  <div
                    data-motion-card
                    className="relative z-10 rounded-2xl border p-5 shadow-xl"
                    style={{
                      borderColor: "color-mix(in srgb, var(--flame) 28%, var(--editorial-border))",
                      ...previewSurface,
                      boxShadow: "0 18px 36px -24px color-mix(in srgb, var(--text-primary) 48%, transparent)",
                    }}
                  >
                    <div className="mb-5 flex items-center justify-between gap-2">
                      <span className="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-flame" style={{ backgroundColor: "color-mix(in srgb, var(--flame) 12%, var(--surface))" }}>Source check</span>
                      <span className="text-xs text-ink-muted">BriefReady</span>
                    </div>
                    <p className="text-sm font-semibold text-ink">Review the suggestion against its source.</p>
                    <p className="mt-2 text-xs leading-5 text-ink-muted">A small interface detail, tuned with a transparent motion model.</p>
                    <div className="mt-5 h-1.5 overflow-hidden rounded-full" style={{ backgroundColor: "color-mix(in srgb, var(--text-primary) 12%, var(--surface))" }}>
                      <motion.div
                        data-motion-progress
                        className="h-full w-2/3 rounded-full bg-flame"
                        animate={prefersReducedMotion || paused ? { x: "0%" } : { x: ["-100%", "55%"] }}
                        transition={prefersReducedMotion || paused ? { duration: 0 } : { ...transition, delay: 0.08 }}
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <p data-motion-caption className="mt-3 min-h-10 px-2 text-center text-xs leading-5 text-ink-muted">
            {prefersReducedMotion ? "Reduced motion preference is active; preview is static." : paused ? "Preview paused." : "The card and progress accent use the selected transition."}
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {settingLabels.map(({ key, label, description }) => {
              const range = STUDIO_LIMITS[key];
              return (
                <label key={key} className={cn("space-y-2", key === "duration" && mode === "spring" && "opacity-55")}>
                  <span className="flex items-center justify-between gap-2 text-sm font-medium text-ink">
                    {label}<output className="font-mono text-xs text-ink-muted">{settings[key]}{key === "duration" ? "s" : ""}</output>
                  </span>
                  <input
                    type="range"
                    min={range.min}
                    max={range.max}
                    step={range.step}
                    value={settings[key]}
                    disabled={key === "duration" && mode === "spring"}
                    onChange={(event) => updateSetting(key, Number(event.target.value))}
                    aria-label={label}
                    aria-valuetext={`${settings[key]}${key === "duration" ? " seconds" : ""}`}
                    className="h-6 w-full cursor-pointer accent-flame focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame disabled:cursor-not-allowed"
                  />
                  <span className="block text-xs leading-5 text-ink-muted">{description}</span>
                </label>
              );
            })}
            <label className={cn("space-y-2 sm:col-span-2", mode === "spring" && "opacity-55")}>
              <span className="block text-sm font-medium text-ink">Tween easing</span>
              <select
                value={settings.easing}
                disabled={mode === "spring"}
                onChange={(event) => updateSetting("easing", event.target.value as StudioEasing)}
                aria-label="Tween easing"
                className="min-h-11 w-full rounded-lg border px-3 py-2 text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame disabled:cursor-not-allowed"
                style={{ ...panelBorder, ...previewSurface }}
              >
                {STUDIO_LIMITS.easing.map((easing) => <option key={easing} value={easing}>{easing}</option>)}
              </select>
              <span className="block text-xs leading-5 text-ink-muted">Select the timing curve applied to the tween.</span>
            </label>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={replay} className="min-h-11 rounded-lg border px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame" style={panelBorder}>Replay animation</button>
            <button type="button" onClick={() => setPaused((value) => !value)} disabled={Boolean(prefersReducedMotion)} aria-pressed={paused} className="min-h-11 rounded-lg border px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame disabled:cursor-not-allowed disabled:opacity-55" style={panelBorder}>{paused ? "Resume" : "Pause"}</button>
            <button type="button" onClick={reset} className="min-h-11 rounded-lg px-3 py-2 text-sm text-ink-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame">Reset settings</button>
            <span className="text-xs text-ink-muted">{mode === "spring" ? "Physics-based response" : "Duration-based timing"}</span>
          </div>
        </div>

        <div className="min-w-0 p-5 sm:p-7">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-ink">Generated snippet</p>
              <p className="mt-1 text-xs text-ink-muted">A fixed React example, parameterized by the controls.</p>
            </div>
            <button
              type="button"
              onClick={copySnippet}
              className="min-h-11 shrink-0 rounded-lg border px-3 py-2 text-xs font-medium text-ink transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame"
              style={panelBorder}
              aria-live="polite"
            >
              {copied ? "Copied" : "Copy code"}
            </button>
          </div>
          <pre className="min-h-[260px] overflow-x-auto rounded-2xl border p-4 text-xs leading-6 text-ink" style={{ ...panelBorder, ...subtleSurface }}><code>{snippet}</code></pre>
          <div className="mt-4 rounded-xl border p-4" style={panelBorder}>
            <p className="text-xs font-semibold text-ink">What the controls mean</p>
            <p className="mt-2 text-xs leading-5 text-ink-muted">
              Spring mode combines stiffness, damping, and mass to determine how the card responds. Tween mode uses duration and easing for a predictable timeline. Reduced-motion preferences keep the preview still.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t p-5 sm:p-7" style={panelBorder}>
        <div className="grid gap-5 sm:grid-cols-[0.7fr_1.3fr] sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-flame">Scroll transition example</p>
            <h3 className="mt-2 text-lg font-semibold text-ink">Motion can respond to context, too.</h3>
            <p className="mt-2 text-sm leading-6 text-ink-muted">Scroll this card into view. It uses the same selected transition; reduced-motion preferences show it in place without moving.</p>
          </div>
          <div className="flex min-h-36 items-center justify-center overflow-hidden rounded-2xl border p-5" style={{ ...panelBorder, ...previewSurface }}>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -24, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={prefersReducedMotion ? { duration: 0 } : { ...createStudioTransition(mode, settings), delay: 0.08 }}
              className="w-full max-w-sm rounded-xl border p-4"
              style={{ ...panelBorder, backgroundColor: "color-mix(in srgb, var(--flame) 5%, var(--surface))" }}
            >
              <p className="text-sm font-semibold text-ink">A contextual reveal</p>
              <p className="mt-1 text-xs text-ink-muted">Scroll-triggered · {mode} · {mode === "spring" ? `${settings.stiffness} stiffness` : `${settings.duration}s ${settings.easing}`}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

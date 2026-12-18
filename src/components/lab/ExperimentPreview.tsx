const previewFrameStyle = {
  backgroundColor: "color-mix(in srgb, var(--surface) 88%, transparent)",
  borderColor: "var(--editorial-border)",
};

export function ExperimentPreview({ experimentId }: { experimentId: string }) {
  if (experimentId === "motion-studio") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border"
        style={{
          ...previewFrameStyle,
          backgroundImage: "radial-gradient(ellipse at center, color-mix(in srgb, var(--flame) 12%, transparent), transparent 70%)",
        }}
      >
        <div
          className="absolute h-14 w-24 -translate-x-3 -translate-y-2 rotate-[-8deg] rounded-xl border"
          style={{
            borderColor: "color-mix(in srgb, var(--flame) 28%, var(--editorial-border))",
            backgroundColor: "color-mix(in srgb, var(--surface) 82%, transparent)",
          }}
        />
        <div
          className="absolute h-14 w-24 translate-x-1 translate-y-1 rotate-[5deg] rounded-xl border shadow-lg"
          style={{
            borderColor: "color-mix(in srgb, var(--flame) 42%, var(--editorial-border))",
            backgroundColor: "var(--surface)",
            boxShadow: "0 10px 24px -16px color-mix(in srgb, var(--text-primary) 55%, transparent)",
          }}
        />
        <div data-preview-track className="absolute h-1 w-16 translate-y-9 overflow-hidden rounded-full" style={{ backgroundColor: "color-mix(in srgb, var(--text-primary) 12%, var(--surface))" }}>
          <div data-preview-progress className="h-full w-10 rounded-full" style={{ backgroundColor: "var(--flame)" }} />
        </div>
      </div>
    );
  }

  if (experimentId === "algorithm-visualizer") {
    return (
      <div
        aria-hidden="true"
        className="flex h-28 items-end justify-center gap-1 rounded-xl border px-7 pb-4"
        style={previewFrameStyle}
      >
        {[28, 52, 38, 76, 44, 64, 34, 84, 48, 68, 40, 58].map((height, index) => (
          <span
            key={index}
            data-preview-bar
            className="w-2 rounded-t-sm"
            style={{
              height: `${height}%`,
              backgroundColor: `color-mix(in srgb, var(--flame) ${58 + (index % 4) * 10}%, var(--surface))`,
            }}
          />
        ))}
      </div>
    );
  }

  if (experimentId === "knn-playground") {
    return (
      <div aria-hidden="true" className="relative h-28 overflow-hidden rounded-xl border" style={previewFrameStyle}>
        <span className="absolute left-[22%] top-[24%] h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "var(--lavender)" }} />
        <span className="absolute left-[30%] top-[52%] h-2 w-2 rounded-full" style={{ backgroundColor: "var(--lavender)" }} />
        <span className="absolute left-[40%] top-[34%] h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "var(--lavender)" }} />
        <span className="absolute right-[22%] top-[26%] h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "var(--accent-ice)" }} />
        <span className="absolute right-[33%] top-[51%] h-2 w-2 rounded-full" style={{ backgroundColor: "var(--accent-ice)" }} />
        <span className="absolute right-[21%] bottom-[16%] h-2 w-2 rounded-full" style={{ backgroundColor: "var(--accent-ice)" }} />
        <span
          data-preview-query
          className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 shadow-[0_0_0_5px_color-mix(in_srgb,var(--flame)_20%,transparent)]"
          style={{ borderColor: "var(--surface)", backgroundColor: "var(--flame)" }}
        />
      </div>
    );
  }

  if (experimentId === "dev-terminal") {
    return (
      <div
        aria-hidden="true"
        className="h-28 overflow-hidden rounded-xl border p-3 font-mono text-[10px] leading-5 text-ink-muted"
        style={{ ...previewFrameStyle, backgroundColor: "color-mix(in srgb, var(--text-primary) 5%, var(--surface))" }}
      >
        <p><span className="text-flame">$</span> projects</p>
        <p className="pl-3 text-ink-soft">BriefReady · SHRAMIK</p>
        <p><span className="text-flame">$</span> skills</p>
        <p className="pl-3 text-ink-soft">React · TypeScript · Python</p>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-28 items-center justify-center rounded-xl border font-mono text-xs text-ink-muted"
      style={previewFrameStyle}
    >
      Engineering experiment
    </div>
  );
}

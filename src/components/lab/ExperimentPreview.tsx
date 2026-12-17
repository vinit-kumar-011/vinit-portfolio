export function ExperimentPreview({ experimentId }: { experimentId: string }) {
  if (experimentId === "motion-studio") {
    return (
      <div aria-hidden="true" className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.10),transparent_70%)]">
        <div className="absolute h-14 w-24 -translate-x-3 -translate-y-2 rotate-[-8deg] rounded-xl border border-primary/20 bg-background/70" />
        <div className="absolute h-14 w-24 translate-x-1 translate-y-1 rotate-[5deg] rounded-xl border border-primary/30 bg-background/90 shadow-lg shadow-primary/10" />
        <div className="absolute h-1 w-16 translate-y-9 overflow-hidden rounded-full bg-muted"><div className="h-full w-10 rounded-full bg-primary" /></div>
      </div>
    );
  }
  if (experimentId === "algorithm-visualizer") {
    return (
      <div aria-hidden="true" className="flex h-28 items-end justify-center gap-1 rounded-xl border border-border/60 bg-background/50 px-7 pb-4">
        {[28, 52, 38, 76, 44, 64, 34, 84, 48, 68, 40, 58].map((height, index) => (
          <span key={index} className="w-2 rounded-t-sm bg-primary/70" style={{ height: `${height}%` }} />
        ))}
      </div>
    );
  }
  if (experimentId === "knn-playground") {
    return (
      <div aria-hidden="true" className="relative h-28 overflow-hidden rounded-xl border border-border/60 bg-background/50">
        <span className="absolute left-[22%] top-[24%] h-2.5 w-2.5 rounded-full bg-sky-500" />
        <span className="absolute left-[30%] top-[52%] h-2 w-2 rounded-full bg-sky-500" />
        <span className="absolute left-[40%] top-[34%] h-2.5 w-2.5 rounded-full bg-sky-500" />
        <span className="absolute right-[22%] top-[26%] h-2.5 w-2.5 rounded-full bg-orange-500" />
        <span className="absolute right-[33%] top-[51%] h-2 w-2 rounded-full bg-orange-500" />
        <span className="absolute right-[21%] bottom-[16%] h-2 w-2 rounded-full bg-orange-500" />
        <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-primary shadow-[0_0_0_5px_hsl(var(--primary)/0.18)]" />
      </div>
    );
  }
  if (experimentId === "dev-terminal") {
    return (
      <div aria-hidden="true" className="h-28 overflow-hidden rounded-xl border border-border/60 bg-[hsl(var(--foreground)/0.04)] p-3 font-mono text-[10px] leading-5 text-muted-foreground">
        <p><span className="text-primary">$</span> projects</p>
        <p className="pl-3">BriefReady · SHRAMIK</p>
        <p><span className="text-primary">$</span> skills</p>
        <p className="pl-3">React · TypeScript · Python</p>
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="flex h-28 items-center justify-center rounded-xl border border-border/60 bg-background/50 font-mono text-xs text-muted-foreground">
      Engineering experiment
    </div>
  );
}

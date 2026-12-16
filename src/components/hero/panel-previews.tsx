/**
 * Stylised interface previews for the floating hero panels.
 * These are clearly abstract representations of the projects' domains — they
 * are conceptual art, not screenshots of shipped product functionality.
 * (Authentic product screenshots may replace them when supplied.)
 */

/** SHRAMIK — labour-market analytics: demand/supply trends and skill-gap band. */
export function ShramikAnalytics() {
  return (
    <div className="flex h-[7.25rem] w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#0d1512]/85">
      <div className="flex w-[2.35rem] shrink-0 flex-col gap-1.5 border-r border-white/[0.07] bg-white/[0.02] p-1.5">
        <div
          className="h-3.5 w-3.5 rounded-[4px]"
          style={{ background: "linear-gradient(135deg, #34d399, #0f766e)" }}
        />
        <div className="mt-1 h-1.5 w-full rounded-full bg-[#34d399]/70" />
        <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
        <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
        <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
      </div>
      <div className="flex-1 p-2">
        <div className="flex items-center justify-between">
          <p className="text-[0.4375rem] font-medium tracking-wide text-white/70">
            Demand · Skill Gap
          </p>
          <div
            className="rounded-full px-1.5 py-[0.15rem] text-[0.35rem] font-semibold uppercase tracking-wider"
            style={{ background: "rgba(52,211,153,0.18)", color: "#6ee7b7" }}
          >
            Early warning
          </div>
        </div>
        <div className="relative mt-1 h-[3.35rem]">
          <svg viewBox="0 0 190 62" className="h-full w-full" role="img" aria-label="Abstract demand and skill-gap chart">
            <defs>
              <linearGradient id="shramikGap" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <g stroke="#8fa3c8" strokeOpacity="0.08" strokeWidth="0.6">
              {[14, 30, 46].map((y) => (
                <line key={y} x1="6" y1={y} x2="184" y2={y} />
              ))}
            </g>
            <path
              d="M6 46 L32 40 L58 42 L84 32 L110 26 L136 18 L162 12 L184 8 L184 22 L162 27 L136 34 L110 41 L84 47 L58 52 L32 51 L6 54 Z"
              fill="url(#shramikGap)"
            />
            <path
              d="M6 54 L32 51 L58 52 L84 47 L110 41 L136 34 L162 27 L184 22"
              fill="none"
              stroke="#5b6b94"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M6 46 L32 40 L58 42 L84 32 L110 26 L136 18 L162 12 L184 8"
              fill="none"
              stroke="#34d399"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            {[
              [58, 42],
              [110, 26],
              [162, 12],
            ].map(([x, y]) => (
              <circle key={`${x}`} cx={x} cy={y} r="1.8" fill="#a7f3d0" />
            ))}
          </svg>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5">
          {["OCC", "SKILL", "GEO"].map((label, i) => (
            <div
              key={label}
              className="flex flex-1 items-center gap-1 rounded-[4px] border border-white/[0.06] bg-white/[0.03] px-1 py-[0.2rem]"
            >
              <div className="h-[0.35rem] flex-1 rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#34d399]/70"
                  style={{ width: `${70 - i * 16}%` }}
                />
              </div>
              <span className="text-[0.3rem] font-medium tracking-wider text-white/45">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** BriefReady — scope compiler with evidence and clarification indicators. */
export function BriefReadyCompiler() {
  return (
    <div className="flex h-[7.25rem] w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#12141f]/85">
      <div className="flex w-[2.35rem] shrink-0 flex-col gap-1.5 border-r border-white/[0.07] bg-white/[0.02] p-1.5">
        <div
          className="h-3.5 w-3.5 rounded-[4px]"
          style={{ background: "linear-gradient(135deg, #b7a0ef, #7051c8)" }}
        />
        <div className="mt-1 h-1.5 w-full rounded-full bg-[#b7a0ef]/70" />
        <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
        <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
        <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
      </div>
      <div className="flex-1 p-2">
        <div className="flex items-center justify-between">
          <p className="text-[0.4375rem] font-medium tracking-wide text-white/70">
            Scope Intelligence
          </p>
          <div className="flex items-center gap-[0.2rem]">
            <span
              className="rounded-full px-1 py-[0.12rem] text-[0.31rem] font-semibold"
              style={{ background: "rgba(129,140,248,0.22)", color: "#c7d2fe" }}
            >
              ✓ Evidence
            </span>
            <span
              className="rounded-full px-1 py-[0.12rem] text-[0.31rem] font-semibold"
              style={{ background: "rgba(183,160,239,0.18)", color: "#ddd6fe" }}
            >
              ? Clarify
            </span>
          </div>
        </div>
        <div className="mt-1.5 flex gap-1.5">
          <div className="flex-1 rounded-[5px] border border-white/[0.07] bg-white/[0.03] px-1.5 py-1">
            <div className="h-1 w-5 rounded-full bg-[#b7a0ef]/60" />
            <div className="mt-1 h-[0.3rem] w-7 rounded-full bg-white/30" />
          </div>
          <div className="flex-1 rounded-[5px] border border-white/[0.07] bg-white/[0.03] px-1.5 py-1">
            <div className="h-1 w-5 rounded-full bg-white/25" />
            <div className="mt-1 h-[0.3rem] w-6 rounded-full bg-white/20" />
          </div>
        </div>
        <div className="mt-2 flex h-[2.15rem] items-end gap-[0.2rem]">
          {[42, 65, 38, 78, 55, 88, 70, 96, 60, 82].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-[2px]"
              style={{
                height: `${h}%`,
                background:
                  i % 3 === 2
                    ? "linear-gradient(180deg, rgba(183,160,239,0.9), rgba(112,81,200,0.5))"
                    : "linear-gradient(180deg, rgba(183,160,239,0.45), rgba(183,160,239,0.12))",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** PolarLog — station supply levels and the shipment chain. */
export function PolarLogOps() {
  return (
    <div className="flex h-[7.25rem] w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#0d1420]/85">
      <div className="flex w-[2.35rem] shrink-0 flex-col gap-1.5 border-r border-white/[0.07] bg-white/[0.02] p-1.5">
        <div
          className="h-3.5 w-3.5 rounded-[4px]"
          style={{ background: "linear-gradient(135deg, #7dd3fc, #0369a1)" }}
        />
        <div className="mt-1 h-1.5 w-full rounded-full bg-[#7dd3fc]/70" />
        <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
        <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
      </div>
      <div className="flex-1 p-2">
        <div className="flex items-center justify-between">
          <p className="text-[0.4375rem] font-medium tracking-wide text-white/70">Station supply</p>
          <div className="flex items-center gap-1">
            <span className="h-[0.35rem] w-[0.35rem] rounded-full bg-[#34d399]" />
            <span className="text-[0.32rem] font-semibold tracking-wider text-white/55">ONLINE</span>
          </div>
        </div>
        <div className="mt-1.5 flex flex-col gap-[0.38rem]">
          {[
            { label: "BHARATI", fill: 78, warn: false },
            { label: "MAITRI", fill: 62, warn: false },
            { label: "HIMADRI", fill: 34, warn: true },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-1.5">
              <span className="w-[2.65rem] shrink-0 text-[0.31rem] font-medium tracking-wider text-white/50">
                {row.label}
              </span>
              <div className="h-[0.42rem] flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${row.fill}%`,
                    background: row.warn
                      ? "linear-gradient(90deg, #7dd3fc, #38bdf8)"
                      : "linear-gradient(90deg, rgba(125,211,252,0.85), rgba(56,189,248,0.55))",
                  }}
                />
              </div>
              {row.warn && (
                <span
                  className="rounded-full px-[0.3rem] py-[0.08rem] text-[0.28rem] font-bold"
                  style={{ background: "rgba(251,191,36,0.2)", color: "#fcd34d" }}
                >
                  LOW
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-[0.3rem]">
          {["PENDING", "IN TRANSIT", "DELIVERED"].map((step, i) => (
            <div key={step} className="flex flex-1 items-center gap-[0.25rem]">
              <span
                className="h-[0.42rem] w-[0.42rem] rounded-full border"
                style={{
                  borderColor: i <= 1 ? "#7dd3fc" : "rgba(255,255,255,0.25)",
                  background: i === 0 ? "#7dd3fc" : i === 1 ? "rgba(125,211,252,0.35)" : "transparent",
                }}
              />
              <span className="text-[0.28rem] font-semibold tracking-wider text-white/45">{step}</span>
              {i < 2 && <span className="h-px flex-1 bg-white/15" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Abstract machine-learning data surface — lavender wireframe terrain.
 *  Coordinates are rounded to 2 decimals so SSR (Node) and the client render
 *  identical strings even if their transcendental-math last bits differ. */
export function WireframeSurface() {
  const rows = Array.from({ length: 12 }, (_, r) => {
    const y = 14 + r * 7.2;
    const near = 0.35 + 0.65 * (r / 11);
    const points: string[] = [];
    for (let c = 0; c <= 24; c++) {
      const x = 5 + c * 7.6;
      const peakA = 26 * near * Math.exp(-Math.pow((x - 80) / 28, 2));
      const peakB = 15 * near * Math.exp(-Math.pow((x - 136) / 20, 2));
      const ripple = Math.sin(x * 0.12 + r * 0.9) * 1.3;
      points.push(`${x.toFixed(2)},${(y - peakA - peakB - ripple).toFixed(2)}`);
    }
    return points.join(" ");
  });

  return (
    <div className="overflow-hidden rounded-[12px] border border-white/10 bg-[#0e1220]/80 p-2">
      <svg viewBox="0 0 190 106" className="h-full w-full" role="img" aria-label="Abstract wireframe data surface">
        <g stroke="#b7a0ef" strokeWidth="0.55" fill="none">
          {rows.map((pts, i) => (
            <polyline key={i} points={pts} strokeOpacity={0.25 + (i / 11) * 0.5} />
          ))}
        </g>
      </svg>
    </div>
  );
}

/** Processor / AI chip mark. */
export function ChipMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" role="img" aria-label="AI processor chip">
      <g stroke="#FFA15C" strokeWidth="1.8" strokeLinecap="round" fill="none">
        <rect x="13" y="13" width="22" height="22" rx="4.5" />
        <rect x="19.5" y="19.5" width="9" height="9" rx="2" fill="rgba(255,161,92,0.25)" />
        <path d="M19 13V8M24 13V8M29 13V8M19 35v5M24 35v5M29 35v5M13 19H8M13 24H8M13 29H8M35 19h5M35 24h5M35 29h5" />
      </g>
    </svg>
  );
}

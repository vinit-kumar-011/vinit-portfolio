import type { ProjectId } from "@/data/projects";

type ProjectArtworkProps = {
  projectId: ProjectId;
  compact?: boolean;
};

/** Bespoke conceptual art direction; these SVG compositions are not screenshots. */
export function ProjectArtwork({ projectId, compact = false }: ProjectArtworkProps) {
  const height = compact ? "h-[12rem] sm:h-[14rem]" : "h-[clamp(14rem,30vw,26rem)]";
  const accent =
    projectId === "shramik"
      ? "var(--accent-emerald)"
      : projectId === "briefready"
        ? "var(--accent-lavender-solid)"
        : "var(--accent-ice)";

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[18px] border ${height}`}
      style={{
        borderColor: "var(--editorial-border)",
        background: `radial-gradient(110% 95% at 82% 5%, color-mix(in srgb, ${accent} 18%, transparent), transparent 62%), linear-gradient(145deg, var(--editorial-fill-strong), var(--bg))`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 800 430" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`art-line-${projectId}`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={accent} stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--flame)" stopOpacity="0.44" />
          </linearGradient>
          <radialGradient id={`art-glow-${projectId}`} cx="0" cy="0" r="1" gradientTransform="translate(520 200) rotate(90) scale(190 310)">
            <stop stopColor={accent} stopOpacity="0.16" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="800" height="430" fill={`url(#art-glow-${projectId})`} />
        <path d="M0 72H800M0 144H800M0 216H800M0 288H800M0 360H800" stroke="var(--divider)" strokeOpacity="0.38" />
        <path d="M80 0V430M176 0V430M272 0V430M368 0V430M464 0V430M560 0V430M656 0V430M752 0V430" stroke="var(--divider)" strokeOpacity="0.3" />

        {projectId === "shramik" && (
          <g>
            <path d="M88 304C170 280 195 215 274 223C354 231 391 142 471 158C547 173 590 106 710 98" stroke={`url(#art-line-${projectId})`} strokeWidth="2" strokeDasharray="5 10" />
            <path d="M88 304C181 316 242 281 318 284C404 287 481 220 552 231C617 241 664 202 710 188" stroke="var(--flame)" strokeOpacity="0.42" strokeWidth="1.5" />
            <circle cx="274" cy="223" r="9" fill="var(--bg)" stroke={accent} strokeWidth="2" />
            <circle cx="471" cy="158" r="12" fill="var(--bg)" stroke={accent} strokeWidth="2" />
            <circle cx="710" cy="98" r="7" fill={accent} fillOpacity="0.88" />
            <circle cx="552" cy="231" r="6" fill="var(--bg)" stroke="var(--flame)" strokeWidth="1.5" />
            <path d="M138 101h128m-128 12h73" stroke="var(--text-secondary)" strokeOpacity="0.23" strokeWidth="3" strokeLinecap="round" />
            <path d="M588 331h114m-114 11h72" stroke="var(--text-secondary)" strokeOpacity="0.22" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {projectId === "briefready" && (
          <g>
            <path d="M196 213h146M462 213h146" stroke={`url(#art-line-${projectId})`} strokeWidth="2" strokeDasharray="4 8" />
            <rect x="87" y="139" width="190" height="148" rx="18" fill="var(--surface)" fillOpacity="0.72" stroke={accent} strokeOpacity="0.5" />
            <rect x="305" y="106" width="190" height="214" rx="18" fill="var(--surface)" fillOpacity="0.8" stroke={accent} strokeOpacity="0.76" />
            <rect x="523" y="139" width="190" height="148" rx="18" fill="var(--surface)" fillOpacity="0.72" stroke="var(--flame)" strokeOpacity="0.5" />
            <path d="M114 174h103m-103 14h69m-69 29h118m-118 14h96" stroke="var(--text-secondary)" strokeOpacity="0.28" strokeWidth="3" strokeLinecap="round" />
            <path d="M333 145h126m-126 14h88m-88 51h126m-126 14h99m-99 43h71" stroke="var(--text-secondary)" strokeOpacity="0.32" strokeWidth="3" strokeLinecap="round" />
            <path d="M550 174h112m-112 14h80m-80 43h126m-126 14h74" stroke="var(--text-secondary)" strokeOpacity="0.28" strokeWidth="3" strokeLinecap="round" />
            <circle cx="400" cy="109" r="5" fill={accent} />
            <circle cx="617" cy="143" r="5" fill="var(--flame)" />
          </g>
        )}

        {projectId === "polarlog" && (
          <g>
            <path d="M112 307C204 276 230 167 332 181C421 194 452 285 552 253C611 234 645 168 710 134" stroke={`url(#art-line-${projectId})`} strokeWidth="2" strokeDasharray="5 9" />
            <path d="M112 307l-19-9m19 9-5-21m220-105-11-18m11 18 20-3m205 75 9 18m-9-18-19 5m178-123 18 11m-18-11-3 20" stroke={accent} strokeOpacity="0.62" strokeWidth="2" strokeLinecap="round" />
            <rect x="83" y="276" width="58" height="58" rx="16" fill="var(--surface)" stroke={accent} strokeOpacity="0.65" />
            <rect x="302" y="152" width="58" height="58" rx="16" fill="var(--surface)" stroke={accent} strokeOpacity="0.78" />
            <rect x="523" y="224" width="58" height="58" rx="16" fill="var(--surface)" stroke="var(--flame)" strokeOpacity="0.64" />
            <rect x="679" y="104" width="58" height="58" rx="16" fill="var(--surface)" stroke={accent} strokeOpacity="0.72" />
            <circle cx="112" cy="305" r="7" fill={accent} />
            <circle cx="331" cy="181" r="7" fill={accent} />
            <circle cx="552" cy="253" r="7" fill="var(--flame)" />
            <circle cx="708" cy="134" r="7" fill={accent} />
          </g>
        )}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg)]/55 to-transparent" />
      <div className="absolute bottom-4 left-4 rounded-full border px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.17em] text-ink-muted backdrop-blur" style={{ borderColor: "var(--editorial-border)", background: "var(--glass-fill)" }}>
        Conceptual artwork
      </div>
    </div>
  );
}

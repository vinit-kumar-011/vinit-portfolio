import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const alt = "Vinit Kumar — Software Engineer, AI & ML";

const INK = "#0B0D13";
const PAPER = "#F5F3F0";
const FLAME = "#FFA15C";
const MUTED = "#8A8F9E";

/** Deterministic gradient used for the card background. */
function inkGradient(id: string) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#0B0D13" />
      <stop offset="58%" stopColor="#101421" />
      <stop offset="100%" stopColor="#1B1F2E" />
    </linearGradient>
  );
}

/**
 * Shared social card. Rendered on the edge so the images are cached at the
 * CDN and cost no runtime server work.
 */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: INK,
          fontFamily: "sans-serif",
          color: PAPER,
        }}
      >
        {/* Dark-to-blue cinematic wash, plus the horizon hairline. */}
        <svg width="1200" height="630" style={{ position: "absolute", inset: 0 }}>
          <defs>{inkGradient("wash")}</defs>
          <rect width="1200" height="630" fill="url(#wash)" />
          <line x1="0" y1="384" x2="1200" y2="384" stroke="#2A3044" strokeWidth="1" />
          <circle cx="238" cy="384" r="96" fill="none" stroke="#2A3044" strokeWidth="1" />
          <circle cx="238" cy="384" r="150" fill="none" stroke="#22283A" strokeWidth="1" />
        </svg>

        {/* Accent field above the horizon, echoing the hero composition. */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 420,
            height: 384,
            background: "radial-gradient(closest-side, rgba(255,161,92,0.18), transparent)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", padding: "72px 84px", gap: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: FLAME,
                boxShadow: "0 0 24px rgba(255,161,92,0.75)",
              }}
            />
            <span style={{ fontSize: 22, letterSpacing: "0.22em", color: MUTED, textTransform: "uppercase" }}>
              {`{vinit kumar}`}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 18 }}>
            <div style={{ fontSize: 88, fontWeight: 600, lineHeight: 0.98, letterSpacing: "-0.03em" }}>
              Vinit Kumar
            </div>
            <div style={{ fontSize: 38, color: PAPER, opacity: 0.92, letterSpacing: "0.02em" }}>
              Software Engineer · AI &amp; ML
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 26 }}>
            {["React", "Next.js", "TypeScript", "Node.js", "AI & ML"].map((tag) => (
              <div
                key={tag}
                style={{
                  fontSize: 18,
                  color: PAPER,
                  opacity: 0.82,
                  padding: "8px 16px",
                  border: "1px solid rgba(245,243,240,0.18)",
                  borderRadius: 999,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 84,
            bottom: 56,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.01em" }}>vinitdev.cv</span>
          <span style={{ fontSize: 18, color: MUTED }}>
            Software Engineering, Artificial Intelligence &amp; Machine Learning
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      debug: false,
    },
  );
}

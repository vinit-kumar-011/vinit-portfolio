import { ImageResponse } from "next/og";
import { projectsById, type ProjectId } from "@/data/projects";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const alt = "Case study — Vinit Kumar";

const INK = "#0B0D13";
const PAPER = "#F5F3F0";
const FLAME = "#FFA15C";
const MUTED = "#8A8F9E";

/** A shared visual identity for every project card, driven by the project data. */
async function CaseStudyOgImage({ slug }: { slug: string }) {
  const project = projectsById[slug as ProjectId];
  if (!project) return null;

  const chips = [project.category, project.period, ...project.stack.slice(0, 3)];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          background: INK,
          fontFamily: "sans-serif",
          color: PAPER,
        }}
      >
        <svg width="1200" height="630" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="wash" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B0D13" />
              <stop offset="60%" stopColor="#101421" />
              <stop offset="100%" stopColor="#1B1F2E" />
            </linearGradient>
          </defs>
          <rect width="1200" height="630" fill="url(#wash)" />
          <line x1="0" y1="384" x2="1200" y2="384" stroke="#2A3044" strokeWidth="1" />
        </svg>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "76px 84px",
            gap: 22,
            position: "relative",
          }}
        >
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
            <span
              style={{ fontSize: 20, letterSpacing: "0.22em", color: MUTED, textTransform: "uppercase" }}
            >
              Case study
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 10 }}>
            <div style={{ fontSize: 78, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.03em" }}>
              {project.name}
            </div>
            <div style={{ fontSize: 32, color: PAPER, opacity: 0.9, maxWidth: 900 }}>
              {project.tagline}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
            {chips.map((chip) => (
              <div
                key={chip}
                style={{
                  fontSize: 18,
                  color: PAPER,
                  opacity: 0.85,
                  padding: "8px 16px",
                  border: "1px solid rgba(245,243,240,0.18)",
                  borderRadius: 999,
                }}
              >
                {chip}
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "absolute", right: 84, bottom: 56, display: "flex", gap: 12 }}>
          <span style={{ fontSize: 26, color: MUTED }}>vinitdev.cv</span>
        </div>
      </div>
    ),
    {
      ...size,
      debug: false,
    },
  );
}

export default async function OgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const response = await CaseStudyOgImage({ slug });
  if (response) return response;
  return new Response("Not found", { status: 404 });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsById[slug as ProjectId];
  return {
    title: project ? `${project.name} — Case study` : "Case study",
    description: project ? project.tagline : "Case study by Vinit Kumar",
    openGraph: {
      title: project ? `${project.name} — Case study` : "Case study",
      description: project ? project.tagline : "Case study by Vinit Kumar",
      type: "article",
    },
  };
}

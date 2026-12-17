"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  BOUNDS,
  CLUSTER_COLORS,
  CLUSTER_NAMES,
  decisionRegions,
  generateClusters,
  knn,
  type ClusterLabel,
  type DistanceMetric,
  type Point,
} from "@/lib/knn";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { cn } from "@/lib/utils";

type Brush = ClusterLabel | "query";

const BRUSHES: { id: Brush; label: string }[] = [
  { id: "query", label: "Query point" },
  { id: 0, label: "Class A" },
  { id: 1, label: "Class B" },
  { id: 2, label: "Class C" },
];

export function KnnPlayground() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [points, setPoints] = useState<Point[]>(() => generateClusters());
  const [added, setAdded] = useState<Point[]>([]);
  const [query, setQuery] = useState<{ x: number; y: number } | null>(null);
  const [brush, setBrush] = useState<Brush>("query");
  const [k, setK] = useState(5);
  const [metric, setMetric] = useState<DistanceMetric>("euclidean");
  const [showRegions, setShowRegions] = useState(false);

  const allPoints = useMemo(() => [...points, ...added], [points, added]);
  const result = query ? knn(allPoints, query, k, metric) : null;

  const regions = useMemo(
    () => (showRegions ? decisionRegions(allPoints, k, metric) : []),
    [showRegions, allPoints, k, metric],
  );

  const plotPoint = (clientX: number, clientY: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.round(
      Math.min(BOUNDS.width, Math.max(0, ((clientX - rect.left) / rect.width) * BOUNDS.width)),
    );
    const y = Math.round(
      Math.min(BOUNDS.height, Math.max(0, ((clientY - rect.top) / rect.height) * BOUNDS.height)),
    );
    if (brush === "query") {
      setQuery({ x, y });
    } else {
      setAdded((previous) => [...previous, { x, y, label: brush }]);
    }
  };

  const onKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    if (!query) return;
    const delta = 12;
    let { x, y } = query;
    if (event.key === "ArrowLeft") x -= delta;
    else if (event.key === "ArrowRight") x += delta;
    else if (event.key === "ArrowUp") y -= delta;
    else if (event.key === "ArrowDown") y += delta;
    else return;
    event.preventDefault();
    setQuery({
      x: Math.min(BOUNDS.width, Math.max(0, x)),
      y: Math.min(BOUNDS.height, Math.max(0, y)),
    });
  };

  const randomQuery = () => {
    setQuery({
      x: Math.round(40 + Math.random() * (BOUNDS.width - 80)),
      y: Math.round(40 + Math.random() * (BOUNDS.height - 80)),
    });
  };

  const cellWidth = BOUNDS.width / 30;
  const cellHeight = BOUNDS.height / 21;

  return (
    <section id="knn-playground" aria-labelledby="knn-playground-title" className="scroll-mt-28">
      <SectionReveal>
        <p className="eyebrow">02 / KNN PLAYGROUND</p>
        <h2 id="knn-playground-title" className="mt-4 text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold leading-tight tracking-[-0.03em] text-ink">
          k-nearest neighbours, <em className="font-serif font-normal italic text-flame">in the open.</em>
        </h2>
        <p className="mt-4 max-w-[40rem] text-[0.9375rem] leading-relaxed text-ink-soft">
          Place class points or a query, choose k and a distance metric, and read the prediction with
          the actual neighbours drawn. Synthetic teaching data — not a benchmark.
        </p>
      </SectionReveal>

      <SectionReveal delay={0.08}>
        <div className="editorial-card mt-8 p-5 sm:p-7">
          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <div className="flex flex-col gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Click adds
              <span className="flex flex-wrap gap-1.5" role="group" aria-label="Brush: what a click adds">
                {BRUSHES.map((item) => (
                  <button
                    key={String(item.id)}
                    type="button"
                    aria-pressed={brush === item.id}
                    onClick={() => setBrush(item.id)}
                    className={cn("lab-button", brush === item.id && "lab-button-active")}
                  >
                    {item.label}
                  </button>
                ))}
              </span>
            </div>

            <label className="flex flex-col gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              k · {k}
              <input
                type="range"
                min={1}
                max={15}
                value={k}
                onChange={(event) => setK(Number(event.target.value))}
                className="lab-range"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Metric
              <select
                value={metric}
                onChange={(event) => setMetric(event.target.value as DistanceMetric)}
                className="lab-select"
              >
                <option value="euclidean">Euclidean</option>
                <option value="manhattan">Manhattan</option>
              </select>
            </label>

            <div className="flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={randomQuery} className="lab-button">
                Random query
              </button>
              <button
                type="button"
                onClick={() => setShowRegions((value) => !value)}
                aria-pressed={showRegions}
                className={cn("lab-button", showRegions && "lab-button-active")}
              >
                Decision regions
              </button>
              <button type="button" onClick={() => setAdded([])} disabled={added.length === 0} className="lab-button">
                Clear mine
              </button>
              <button
                type="button"
                onClick={() => {
                  setPoints(generateClusters());
                  setAdded([]);
                  setQuery(null);
                }}
                className="lab-button"
              >
                Reset
              </button>
            </div>
          </div>

          <svg
            ref={svgRef}
            viewBox={`0 0 ${BOUNDS.width} ${BOUNDS.height}`}
            onClick={(event) => plotPoint(event.clientX, event.clientY)}
            onKeyDown={onKeyDown}
            tabIndex={0}
            role="img"
            aria-label={
              result
                ? `k-nearest-neighbours plot. Query classified as class ${CLUSTER_NAMES[result.predicted]} with a ${Math.round(result.confidence * 100)} percent neighbour vote share using k equals ${k}.`
                : "k-nearest-neighbours plot. Click to add a query point; use arrow keys to move it."
            }
            className="lab-plot mt-6 w-full cursor-crosshair rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-flame"
          >
            {regions.map((label, index) => {
              const column = index % 30;
              const row = Math.floor(index / 30);
              return (
                <rect
                  key={index}
                  x={column * cellWidth}
                  y={row * cellHeight}
                  width={cellWidth}
                  height={cellHeight}
                  fill={CLUSTER_COLORS[label]}
                  opacity={0.14}
                />
              );
            })}
            {allPoints.map((point, index) => (
              <circle
                key={`${point.x}-${point.y}-${index}`}
                cx={point.x}
                cy={point.y}
                r={5}
                fill={CLUSTER_COLORS[point.label]}
                opacity={0.9}
              />
            ))}
            {query &&
              result?.neighbors.map((neighbor) => (
                <line
                  key={neighbor.index}
                  x1={query.x}
                  y1={query.y}
                  x2={neighbor.point.x}
                  y2={neighbor.point.y}
                  stroke="var(--text-primary)"
                  strokeWidth={1}
                  strokeDasharray="3 4"
                  opacity={0.55}
                />
              ))}
            {query && (
              <>
                <circle
                  cx={query.x}
                  cy={query.y}
                  r={11}
                  fill="none"
                  stroke={CLUSTER_COLORS[result?.predicted ?? 0]}
                  strokeWidth={2}
                />
                <circle cx={query.x} cy={query.y} r={3} fill="var(--text-primary)" />
              </>
            )}
          </svg>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.75rem] text-ink-muted">
            {CLUSTER_NAMES.map((name, label) => (
              <span key={name} className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: CLUSTER_COLORS[label] }}
                  aria-hidden="true"
                />
                Class {name}
              </span>
            ))}
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-flame" aria-hidden="true" />
              Query
            </span>
          </div>

          <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-3" style={{ borderColor: "var(--editorial-border)" }}>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">Prediction</p>
              <p className="mt-1 font-mono text-[1.35rem] text-ink">
                {result ? `Class ${CLUSTER_NAMES[result.predicted]}` : "—"}
              </p>
            </div>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">Neighbour vote share</p>
              <p className="mt-1 font-mono text-[1.35rem] text-ink">
                {result ? `${Math.round(result.confidence * 100)}%` : "—"}
              </p>
            </div>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">Nearest counts</p>
              <p className="mt-1 font-mono text-[0.8125rem] leading-relaxed text-ink-soft">
                {result
                  ? `A ${result.counts[0]} · B ${result.counts[1]} · C ${result.counts[2]}`
                  : `k ${k} · ${metric}`}
              </p>
            </div>
          </div>

          <p className="mt-4 text-[0.75rem] text-ink-muted" role="status" aria-live="polite">
            {result
              ? `k = ${k}, ${metric} distance: class ${CLUSTER_NAMES[result.predicted]} wins ${result.counts[result.predicted]} of ${result.neighbors.length} neighbours.`
              : "Place a query point to classify it. Points you add are included immediately."}
          </p>
        </div>
      </SectionReveal>
    </section>
  );
}

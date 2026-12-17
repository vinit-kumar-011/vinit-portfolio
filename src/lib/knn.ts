/**
 * Minimal, honest k-nearest-neighbours teaching model.
 *
 * No training pipeline and no benchmark claims — just the algorithm running on
 * synthetic clusters so the behaviour can be inspected directly.
 */

export type ClusterLabel = 0 | 1 | 2;

export type Point = {
  x: number;
  y: number;
  label: ClusterLabel;
};

export type DistanceMetric = "euclidean" | "manhattan";

export const BOUNDS = { width: 600, height: 420 } as const;

export const CLUSTER_NAMES = ["A", "B", "C"] as const;

export const CLUSTER_COLORS = [
  "var(--flame)",
  "var(--lavender)",
  "var(--accent-emerald)",
] as const;

function mulberry32(seed: number): () => number {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CENTERS = [
  { x: 130, y: 120 },
  { x: 430, y: 130 },
  { x: 300, y: 320 },
] as const;

/** Three fixed Gaussian-ish clusters, deterministic for hydration safety. */
export function generateClusters(seed = 11, perCluster = 14): Point[] {
  const random = mulberry32(seed);
  const points: Point[] = [];

  CENTERS.forEach((center, label) => {
    for (let i = 0; i < perCluster; i += 1) {
      const angle = random() * Math.PI * 2;
      const radius = 16 + random() * 58;
      const x = Math.min(
        BOUNDS.width - 14,
        Math.max(14, center.x + Math.cos(angle) * radius),
      );
      const y = Math.min(
        BOUNDS.height - 14,
        Math.max(14, center.y + Math.sin(angle) * radius * 0.72),
      );
      points.push({ x, y, label: label as ClusterLabel });
    }
  });

  return points;
}

export function distance(
  a: { x: number; y: number },
  b: { x: number; y: number },
  metric: DistanceMetric,
): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return metric === "manhattan"
    ? Math.abs(dx) + Math.abs(dy)
    : Math.hypot(dx, dy);
}

export type KnnResult = {
  neighbors: { point: Point; distance: number; index: number }[];
  counts: [number, number, number];
  predicted: ClusterLabel;
  confidence: number;
};

export function knn(
  points: Point[],
  query: { x: number; y: number },
  k: number,
  metric: DistanceMetric,
): KnnResult {
  const neighbors = points
    .map((point, index) => ({ point, distance: distance(point, query, metric), index }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, Math.max(1, Math.min(k, points.length)));

  const counts: [number, number, number] = [0, 0, 0];
  for (const neighbor of neighbors) counts[neighbor.point.label] += 1;

  const predicted = counts.indexOf(Math.max(...counts)) as ClusterLabel;
  return {
    neighbors,
    counts,
    predicted,
    confidence: neighbors.length === 0 ? 0 : counts[predicted] / neighbors.length,
  };
}

/** Classify a grid of cell centres to draw the decision regions. */
export function decisionRegions(
  points: Point[],
  k: number,
  metric: DistanceMetric,
  columns = 30,
  rows = 21,
): ClusterLabel[] {
  const cellWidth = BOUNDS.width / columns;
  const cellHeight = BOUNDS.height / rows;
  const regions: ClusterLabel[] = [];

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const center = {
        x: (column + 0.5) * cellWidth,
        y: (row + 0.5) * cellHeight,
      };
      regions.push(knn(points, center, k, metric).predicted);
    }
  }

  return regions;
}

/**
 * Engineering Lab experiment registry.
 *
 * The Lab showcases creative engineering experiments as they are verified
 * and published. Every entry here is a real, working interactive on /lab —
 * never a placeholder card or a nonfunctional launch button. Private and
 * unverified projects must never appear here.
 */

export type LabCategory = {
  id: string;
  label: string;
  description: string;
};

export type Experiment = {
  id: string;
  title: string;
  category: string;
  summary: string;
  /** In-page anchor on the Lab route. */
  link: string;
  /** Interactive, honest description of what the experiment actually does. */
  capabilities: string[];
};

export const labCategories: LabCategory[] = [
  {
    id: "algorithms",
    label: "Algorithm visualizations",
    description: "Interactive studies of how classic algorithms move, decide and converge.",
  },
  {
    id: "motion-ui",
    label: "UI & motion experiments",
    description: "Interface mechanics, transitions and cinematic interaction studies.",
  },
  {
    id: "ml-experiments",
    label: "Machine learning experiments",
    description: "Small, honest explorations of models, data pipelines and structured outputs.",
  },
  {
    id: "system-design",
    label: "System design explorations",
    description: "Architecture sketches: ingestion, APIs, persistence and reliability patterns.",
  },
  {
    id: "dev-tools",
    label: "Small developer tools",
    description: "Focused utilities that remove friction from everyday engineering work.",
  },
];

/** Verified, publicly viewable experiments — all live on /lab. */
export const experiments: Experiment[] = [
  {
    id: "motion-studio",
    title: "Motion Engineering Studio",
    category: "motion-ui",
    summary:
      "Tune spring physics and tween timing, then inspect or copy the matching React transition snippet.",
    link: "/lab#motion-studio",
    capabilities: [
      "Adjust stiffness, damping, mass, duration and easing",
      "Replay, pause and reset an accessible stacked-card preview",
      "Copy a fixed snippet that matches the selected settings",
    ],
  },
  {
    id: "algorithm-visualizer",
    title: "Algorithm Visualizer",
    category: "algorithms",
    summary:
      "Watch bubble, selection, insertion, merge and quick sort move through real arrays, with comparisons and swaps counted as they happen.",
    link: "/lab#algorithm-visualizer",
    capabilities: [
      "Five sorting algorithms with step-by-step execution",
      "Adjustable array size and speed, plus single-step mode",
      "Live comparison and swap counters",
    ],
  },
  {
    id: "knn-playground",
    title: "KNN Playground",
    category: "ml-experiments",
    summary:
      "A hands-on k-nearest-neighbours demo: place class points, choose k and a distance metric, then classify a query and inspect its neighbours.",
    link: "/lab#knn-playground",
    capabilities: [
      "Click to add class points or place a query",
      "Euclidean and Manhattan metrics, k from 1 to 15",
      "Optional decision-region map and neighbour vote share readout",
    ],
  },
  {
    id: "dev-terminal",
    title: "Developer Terminal",
    category: "dev-tools",
    summary:
      "A read-only terminal that answers with real portfolio facts — skills, projects, socials and the Lab itself. Nothing is executed.",
    link: "/lab#terminal",
    capabilities: [
      "Command palette of honest, locally answered commands",
      "Keyboard history and a small set of Easter eggs",
      "No shell, no network, no evaluation",
    ],
  },
];


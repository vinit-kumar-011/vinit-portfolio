/**
 * Engineering Lab experiment registry.
 *
 * The Lab showcases creative engineering experiments as they are verified
 * and published. `experiments` stays empty until genuine, publicly viewable
 * experiments exist — never render placeholder cards or nonfunctional
 * launch buttons. Private and unverified projects must never appear here.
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
  link?: string;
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

/** Verified, publicly viewable experiments. Currently none — being prepared. */
export const experiments: Experiment[] = [];

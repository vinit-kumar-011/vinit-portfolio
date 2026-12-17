/**
 * Pure sorting-algorithm stepping engine for the Lab visualizer.
 *
 * Each generator yields immutable snapshots, so the UI can play, pause, step
 * and reset without re-running the algorithm or mutating shared state.
 */

export type SortAlgorithmId = "bubble" | "selection" | "insertion" | "merge" | "quick";

export type SortAlgorithmMeta = {
  id: SortAlgorithmId;
  label: string;
  best: string;
  average: string;
  worst: string;
  space: string;
  stable: boolean;
  description: string;
};

export const sortAlgorithms: SortAlgorithmMeta[] = [
  {
    id: "bubble",
    label: "Bubble sort",
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: true,
    description: "Repeatedly swaps adjacent out-of-order pairs, letting the largest value bubble to the end each pass.",
  },
  {
    id: "selection",
    label: "Selection sort",
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: false,
    description: "Finds the smallest remaining value and moves it into place, growing a sorted prefix.",
  },
  {
    id: "insertion",
    label: "Insertion sort",
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: true,
    description: "Takes each value in turn and shifts it left into the already-sorted prefix.",
  },
  {
    id: "merge",
    label: "Merge sort",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
    stable: true,
    description: "Splits the array in half recursively, then merges sorted runs back together.",
  },
  {
    id: "quick",
    label: "Quick sort",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n)",
    stable: false,
    description: "Partitions around a pivot, then sorts each side recursively.",
  },
];

export type SortStep = {
  values: number[];
  compare: number[];
  swap: number[];
  pivot: number | null;
  /** Indices greater than or equal to this are final. */
  sortedFrom: number | null;
  /** Indices less than or equal to this are final. */
  sortedUpTo: number | null;
  message: string;
};

function step(values: number[], partial: Partial<SortStep> & { message: string }): SortStep {
  return {
    values: [...values],
    compare: [],
    swap: [],
    pivot: null,
    sortedFrom: null,
    sortedUpTo: null,
    ...partial,
  };
}

function* bubble(input: number[]): Generator<SortStep> {
  const a = [...input];
  const n = a.length;
  for (let i = 0; i < n - 1; i += 1) {
    for (let j = 0; j < n - 1 - i; j += 1) {
      yield step(a, {
        compare: [j, j + 1],
        message: `Compare ${a[j]} and ${a[j + 1]}.`,
      });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        yield step(a, {
          swap: [j, j + 1],
          message: `Swap ${a[j]} and ${a[j + 1]}.`,
        });
      }
    }
    yield step(a, {
      sortedFrom: n - 1 - i,
      message: `${a[n - 1 - i]} is now in its final position.`,
    });
  }
  yield step(a, { sortedFrom: 0, message: "Array sorted." });
}

function* selection(input: number[]): Generator<SortStep> {
  const a = [...input];
  const n = a.length;
  for (let i = 0; i < n - 1; i += 1) {
    let min = i;
    for (let j = i + 1; j < n; j += 1) {
      yield step(a, {
        compare: [min, j],
        sortedUpTo: i === 0 ? null : i - 1,
        message: `Is ${a[j]} smaller than the current minimum ${a[min]}?`,
      });
      if (a[j] < a[min]) min = j;
    }
    if (min !== i) {
      [a[i], a[min]] = [a[min], a[i]];
      yield step(a, {
        swap: [i, min],
        sortedUpTo: i,
        message: `Move ${a[i]} into position ${i + 1}.`,
      });
    } else {
      yield step(a, { sortedUpTo: i, message: `${a[i]} is already in position.` });
    }
  }
  yield step(a, { sortedUpTo: n - 1, message: "Array sorted." });
}

function* insertion(input: number[]): Generator<SortStep> {
  const a = [...input];
  const n = a.length;
  for (let i = 1; i < n; i += 1) {
    const key = a[i];
    let j = i - 1;
    yield step(a, {
      compare: [j, i],
      sortedUpTo: i - 1,
      message: `Insert ${key} into the sorted prefix.`,
    });
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      yield step(a, {
        swap: [j, j + 1],
        sortedUpTo: i - 1,
        message: `Shift ${a[j]} right.`,
      });
      j -= 1;
    }
    a[j + 1] = key;
    yield step(a, { sortedUpTo: i, message: `Place ${key} at position ${j + 2}.` });
  }
  yield step(a, { sortedUpTo: n - 1, message: "Array sorted." });
}

function* merge(input: number[]): Generator<SortStep> {
  const a = [...input];

  function* sort(lo: number, hi: number): Generator<SortStep> {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    yield* sort(lo, mid);
    yield* sort(mid + 1, hi);

    const left = a.slice(lo, mid + 1);
    const right = a.slice(mid + 1, hi + 1);
    let i = 0;
    let j = 0;
    let k = lo;

    while (i < left.length && j < right.length) {
      yield step(a, {
        compare: [lo + i, mid + 1 + j],
        message: `Compare ${left[i]} and ${right[j]}.`,
      });
      if (left[i] <= right[j]) {
        a[k] = left[i];
        i += 1;
      } else {
        a[k] = right[j];
        j += 1;
      }
      yield step(a, { swap: [k], message: `Write ${a[k]} to position ${k + 1}.` });
      k += 1;
    }
    while (i < left.length) {
      a[k] = left[i];
      yield step(a, { swap: [k], message: `Write ${a[k]} to position ${k + 1}.` });
      i += 1;
      k += 1;
    }
    while (j < right.length) {
      a[k] = right[j];
      yield step(a, { swap: [k], message: `Write ${a[k]} to position ${k + 1}.` });
      j += 1;
      k += 1;
    }
  }

  yield* sort(0, a.length - 1);
  yield step(a, { sortedFrom: 0, message: "Array sorted." });
}

function* quick(input: number[]): Generator<SortStep> {
  const a = [...input];

  function* sort(lo: number, hi: number): Generator<SortStep> {
    if (lo >= hi) return;
    const pivotValue = a[hi];
    let i = lo;
    for (let j = lo; j < hi; j += 1) {
      yield step(a, {
        compare: [j, hi],
        pivot: hi,
        message: `Compare ${a[j]} with pivot ${pivotValue}.`,
      });
      if (a[j] < pivotValue) {
        [a[i], a[j]] = [a[j], a[i]];
        if (i !== j) {
          yield step(a, {
            swap: [i, j],
            pivot: hi,
            message: `Swap ${a[i]} and ${a[j]}.`,
          });
        }
        i += 1;
      }
    }
    [a[i], a[hi]] = [a[hi], a[i]];
    if (i !== hi) {
      yield step(a, {
        swap: [i, hi],
        pivot: i,
        message: `Move pivot ${a[i]} to position ${i + 1}.`,
      });
    }
    yield* sort(lo, i - 1);
    yield* sort(i + 1, hi);
  }

  yield* sort(0, a.length - 1);
  yield step(a, { sortedFrom: 0, message: "Array sorted." });
}

export function* sortSteps(id: SortAlgorithmId, input: number[]): Generator<SortStep> {
  switch (id) {
    case "bubble":
      yield* bubble(input);
      break;
    case "selection":
      yield* selection(input);
      break;
    case "insertion":
      yield* insertion(input);
      break;
    case "merge":
      yield* merge(input);
      break;
    case "quick":
      yield* quick(input);
      break;
  }
}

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

/** Deterministic by seed, so server and first client render agree. */
export function generateArray(size: number, seed = 1): number[] {
  const random = mulberry32(seed);
  return Array.from({ length: size }, () => 5 + Math.floor(random() * 96));
}

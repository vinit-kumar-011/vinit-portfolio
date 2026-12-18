/**
 * Dependency-free logic tests for the Lab engines.
 *
 * Runs without a browser (Node 22 type stripping):
 *   node --experimental-strip-types tests/logic-tests.mjs
 *
 * Covers the sorting step generators (they must actually sort) and the k-NN
 * model used by the playground.
 */
import { generateArray, sortAlgorithms, sortSteps } from "../src/lib/algorithms.ts";
import { decisionRegions, generateClusters, knn } from "../src/lib/knn.ts";
import ts from "typescript";
import {
  buildMotionSnippet,
  clampStudioSettings,
  createStudioTransition,
  defaultStudioSettings,
  STUDIO_LIMITS,
} from "../src/lib/motion-studio.ts";

let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures += 1;
}

const arr = generateArray(20, 7);
check("generateArray: requested length", arr.length === 20);
check("generateArray: deterministic by seed", JSON.stringify(generateArray(20, 7)) === JSON.stringify(arr));
check("generateArray: values inside 5..100", arr.every((value) => value >= 5 && value <= 100));

for (const meta of sortAlgorithms) {
  const input = generateArray(16, 3);
  const frames = [...sortSteps(meta.id, input)];
  const expected = [...input].sort((a, b) => a - b);
  const final = frames[frames.length - 1].values;

  check(`${meta.id}: produces steps`, frames.length > 0);
  check(`${meta.id}: finishes sorted`, JSON.stringify(final) === JSON.stringify(expected));
  check(`${meta.id}: every step keeps the array length`, frames.every((frame) => frame.values.length === input.length));
  check(
    `${meta.id}: comparisons and swaps recorded`,
    frames.some((frame) => frame.compare.length > 0) && frames.some((frame) => frame.swap.length > 0),
  );
}

const points = generateClusters();
check("clusters: three clusters of 14", points.length === 42, String(points.length));
check("clusters: deterministic", JSON.stringify(generateClusters()) === JSON.stringify(points));
check("clusters: labels valid", points.every((point) => point.label >= 0 && point.label <= 2));

const query = { x: 130, y: 120 };
const result = knn(points, query, 5, "euclidean");
check("knn: predicts class A near its centre", result.predicted === 0, String(result.predicted));
check("knn: confidence is a fraction", result.confidence > 0 && result.confidence <= 1);
check(
  "knn: neighbours are nearest-first",
  result.neighbors.every((node, index, all) => index === 0 || all[index - 1].distance <= node.distance),
);
check("knn: respects k", result.neighbors.length === 5);
check("knn: manhattan metric runs", knn(points, query, 5, "manhattan").neighbors.length === 5);
check("knn: k larger than the point set is clamped", knn(points, query, 999, "euclidean").neighbors.length === points.length);

const regions = decisionRegions(points, 5, "euclidean");
check("decision regions: full grid", regions.length === 30 * 21, String(regions.length));
check("decision regions: valid labels", regions.every((label) => label >= 0 && label <= 2));

const studioDefaults = defaultStudioSettings();
const boundedStudio = clampStudioSettings({ stiffness: -10, damping: 1000, mass: 20, duration: -1 });
check("motion studio: stiffness clamped to lower bound", boundedStudio.stiffness === STUDIO_LIMITS.stiffness.min);
check("motion studio: damping clamped to upper bound", boundedStudio.damping === STUDIO_LIMITS.damping.max);
check("motion studio: mass and duration clamped", boundedStudio.mass === STUDIO_LIMITS.mass.max && boundedStudio.duration === STUDIO_LIMITS.duration.min);
const repairedStudio = clampStudioSettings({ stiffness: Number.NaN, mass: Number.POSITIVE_INFINITY, easing: "execute-code" });
check("motion studio: invalid numeric values and easing use safe defaults", repairedStudio.stiffness === studioDefaults.stiffness && repairedStudio.mass === studioDefaults.mass && repairedStudio.easing === studioDefaults.easing);
check("motion studio: reset returns a fresh default settings object", defaultStudioSettings() !== studioDefaults && JSON.stringify(defaultStudioSettings()) === JSON.stringify(studioDefaults));
const springTransition = createStudioTransition("spring", studioDefaults, true);
const tweenTransition = createStudioTransition("tween", { ...studioDefaults, duration: 1.2, easing: "easeOut" }, true);
check("motion studio: mode switch selects spring parameters", springTransition.type === "spring" && springTransition.stiffness === studioDefaults.stiffness);
check("motion studio: mode switch selects tween duration and easing", !("type" in tweenTransition) && tweenTransition.duration === 1.2 && tweenTransition.ease === "easeOut");
check("motion studio: looping transition is marked", springTransition.repeat === Infinity && springTransition.repeatType === "reverse");
const springSnippet = buildMotionSnippet("spring", { ...studioDefaults, stiffness: 310, damping: 17, mass: 1.4 });
const tweenSnippet = buildMotionSnippet("tween", { ...studioDefaults, duration: 1.2, easing: "easeOut" });
check("motion studio: generated spring snippet matches control settings", springSnippet.includes('stiffness: 310') && springSnippet.includes('damping: 17') && springSnippet.includes('mass: 1.4'));
check("motion studio: generated tween snippet matches control settings", tweenSnippet.includes('duration: 1.2') && tweenSnippet.includes('ease: "easeOut"'));
check("motion studio: spring and tween transition use JSX expression braces", springSnippet.includes('transition={{ type: "spring"') && tweenSnippet.includes('transition={{ duration: 1.2'));
check("motion studio: snippet matches the preview keyframes", springSnippet.includes('animate={{ y: [0, -18], opacity: 1, rotate: [0, 4], scale: 1 }}'));
check("motion studio: snippet is a fixed safe template", springSnippet.includes('import { motion } from "motion/react";') && !springSnippet.includes("eval(") && !springSnippet.includes("new Function"));

function tsxSyntaxDiagnostics(source) {
  return ts.transpileModule(source, {
    fileName: "Example.tsx",
    reportDiagnostics: true,
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext },
  }).diagnostics.filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error);
}

for (const [mode, settings] of [
  ["spring", studioDefaults],
  ["spring", { ...studioDefaults, stiffness: 350, damping: 15, mass: 1.3 }],
  ["tween", studioDefaults],
  ["tween", { ...studioDefaults, duration: 1.4, easing: "easeOut" }],
]) {
  const snippet = buildMotionSnippet(mode, settings);
  const diagnostics = tsxSyntaxDiagnostics(snippet);
  check(`motion studio: ${mode} ${JSON.stringify(settings)} is valid TSX`, diagnostics.length === 0, diagnostics.map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, " ")).join("; "));
  const originalBrokenOutput = snippet.replace(/^      transition=\{\{ (.*) \}\}$/m, "      transition={ $1 }");
  check(`motion studio: original broken ${mode} output fails the TSX parser`, originalBrokenOutput !== snippet && tsxSyntaxDiagnostics(originalBrokenOutput).length > 0);
}


console.log(failures === 0 ? `\nALL LOGIC TESTS PASSED` : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);

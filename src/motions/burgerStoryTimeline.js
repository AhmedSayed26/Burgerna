import { clamp, easedRange, lerp } from "../lib/math.js";
import { NOZZLE_POSITIONS, POUR_SHEET_COLUMNS, POUR_SHEET_ROWS } from "./saucePourFrames.js";

/**
 * Scroll windows of the burger story, as fractions of the section's scroll.
 * Keep them in order: the bun must be aside before the bottle comes in.
 */
const WINDOWS = {
  introOut: [0.03, 0.13],
  spread: [0.05, 0.25],
  labelsIn: [0.19, 0.27],
  labelsOut: [0.42, 0.48],
  bunAside: [0.42, 0.53],
  bottleIn: [0.45, 0.54],
  pourCaptionIn: [0.49, 0.55],
  pour: [0.54, 0.76],
  bottleOut: [0.76, 0.83],
  bunBack: [0.79, 0.87],
  collapse: [0.82, 0.94],
  press: [0.88, 0.94],
  outroIn: [0.91, 0.98],
};

/** Still moments shown instead of the scrubbed story when motion is reduced. */
const REDUCED_MOTION_STOPS = [
  { until: 0.15, progress: 0 },
  { until: 0.5, progress: 0.35 },
  { until: 0.8, progress: 0.69 },
  { until: Infinity, progress: 1 },
];

export function getReducedMotionProgress(progress) {
  return REDUCED_MOTION_STOPS.find(({ until }) => progress < until).progress;
}

/** Pours at a steady pace: the footage already has its own easing. */
function getPourFrame(progress) {
  const [start, end] = WINDOWS.pour;
  const pour = clamp((progress - start) / (end - start), 0, 1);
  return Math.round(pour * (NOZZLE_POSITIONS.length - 1));
}

/**
 * Maps story progress (0 to 1) to the CSS variables that BurgerStory reads.
 * Lengths are in cqi: 1cqi is 1% of the burger's width.
 */
export function getBurgerStoryFrame(progress) {
  const at = (name) => easedRange(progress, ...WINDOWS[name]);

  const spread = at("spread") * (1 - at("collapse"));
  const bunAside = at("bunAside") * (1 - at("bunBack"));
  const labels = at("labelsIn") * (1 - at("labelsOut"));
  const press = at("press");
  const pourFrame = getPourFrame(progress);
  const [nozzleX, nozzleY] = NOZZLE_POSITIONS[pourFrame];
  const pourColumn = pourFrame % POUR_SHEET_COLUMNS;
  const pourRow = Math.floor(pourFrame / POUR_SHEET_COLUMNS);
  const outro = at("outroIn");
  const word = Math.max(1 - at("spread"), at("collapse"));
  const pourCaption = at("pourCaptionIn") * (1 - at("bottleOut"));

  return {
    "--spread": spread,
    "--steam-opacity": 1 - easedRange(spread, 0, 0.4),
    "--top-x": `${lerp(0, 82, bunAside)}cqi`,
    "--top-y": `${lerp(0, -36, spread) + lerp(0, 22, bunAside)}cqi`,
    "--top-rotate": `${lerp(0, 24, bunAside)}deg`,
    "--sauce-y": `${lerp(0, -14, spread)}cqi`,
    "--sauce-scale": lerp(0.5, 1, press),
    "--sauce-opacity": easedRange(press, 0.5, 0.75),
    "--pour-column": `${(-100 * pourColumn) / POUR_SHEET_COLUMNS}%`,
    "--pour-row": `${(-100 * pourRow) / POUR_SHEET_ROWS}%`,
    "--swirl-opacity": pourFrame === 0 ? 0 : 1 - easedRange(press, 0.7, 0.95),
    "--swirl-width": lerp(1, 1.3, press),
    "--swirl-height": lerp(1, 0.35, press),
    "--greens-y": `${lerp(0, -14, spread)}cqi`,
    "--patty-y": `${lerp(0, 3, spread)}cqi`,
    "--pickles-y": `${lerp(0, 21, spread)}cqi`,
    "--bottom-y": `${lerp(0, 35, spread)}cqi`,
    "--bottle-x": `${nozzleX}cqi`,
    "--bottle-y": `${nozzleY + lerp(-170, 0, at("bottleIn") * (1 - at("bottleOut")))}cqi`,
    "--word-opacity": word,
    "--word-scale": lerp(1.15, 1, word),
    "--labels-opacity": labels,
    "--pour-caption-opacity": pourCaption,
    "--intro-opacity": 1 - at("introOut"),
    "--outro-opacity": outro,
    // Hidden copy must not catch clicks or keyboard focus.
    "--intro-visibility": at("introOut") === 1 ? "hidden" : "visible",
    "--outro-visibility": outro === 0 ? "hidden" : "visible",
  };
}

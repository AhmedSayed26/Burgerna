import { clamp, lerp } from "../lib/math.js";

const ENTRANCE_MS = 950;
const LANDING = 0.42;

export const LANDING_MS = ENTRANCE_MS * LANDING;
export const SPLASH_MS = 1100;

const SPLASH_DROP_COUNT = 44;
const GRAVITY = 2.6;

/** A short drop that settles softly: no screen shake, and only a slight squash. */
export const BURGER_ENTRANCE = {
  keyframes: [
    { offset: 0, translate: "0 -34svh", opacity: 0, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
    { offset: 0.2, opacity: 1 },
    { offset: LANDING, translate: "0 0", scale: "1 1", easing: "ease-out" },
    { offset: 0.54, scale: "1.04 0.94", easing: "ease-in-out" },
    { offset: 0.74, scale: "0.988 1.014", easing: "ease-in-out" },
    { offset: 1, translate: "0 0", scale: "1 1", opacity: 1 },
  ],
  options: { duration: ENTRANCE_MS },
};

export const WORD_ENTRANCE = {
  keyframes: [{ translate: "0 0" }, { translate: "0 1.2%", offset: 0.3 }, { translate: "0 0" }],
  options: { duration: 420, delay: LANDING_MS, easing: "ease-out" },
};

/** Drops leave both sides of the burger's base. Lengths are in burger widths. */
export function createSplashDrops(random = Math.random) {
  return Array.from({ length: SPLASH_DROP_COUNT }, (_, index) => {
    const side = index % 2 === 0 ? 1 : -1;
    const angle = lerp(0.2, 1.2, random());
    const speed = lerp(0.45, 1.35, random());
    return {
      startX: side * lerp(0.3, 0.46, random()),
      velocityX: side * Math.cos(angle) * speed,
      velocityY: -Math.sin(angle) * speed,
      radius: lerp(0.004, 0.015, random() ** 2),
    };
  });
}

export function getSplashDrop(drop, elapsedMs) {
  const seconds = elapsedMs / 1000;
  return {
    x: drop.startX + drop.velocityX * seconds,
    y: drop.velocityY * seconds + (GRAVITY * seconds ** 2) / 2,
    angle: Math.atan2(drop.velocityY + GRAVITY * seconds, drop.velocityX),
    opacity: clamp((SPLASH_MS - elapsedMs) / (SPLASH_MS * 0.45)),
  };
}

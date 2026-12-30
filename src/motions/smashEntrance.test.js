import assert from "node:assert/strict";
import { test } from "node:test";
import { SPLASH_MS, createSplashDrops, getSplashDrop } from "./smashEntrance.js";

test("drops start at the burger's base, fly outwards and fade before the splash ends", () => {
  for (const drop of createSplashDrops()) {
    const start = getSplashDrop(drop, 0);
    const later = getSplashDrop(drop, 300);
    assert.equal(start.y, 0);
    assert.equal(start.opacity, 1);
    assert.ok(Math.abs(later.x) > Math.abs(start.x));
    assert.equal(getSplashDrop(drop, SPLASH_MS).opacity, 0);
  }
});

test("the splash goes to both sides equally", () => {
  const sides = createSplashDrops().map(({ velocityX }) => Math.sign(velocityX));
  assert.equal(
    sides.reduce((total, side) => total + side, 0),
    0,
  );
});

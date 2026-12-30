import assert from "node:assert/strict";
import { test } from "node:test";
import { getBurgerStoryFrame, getReducedMotionProgress } from "./burgerStoryTimeline.js";
import { NOZZLE_POSITIONS, POUR_SHEET_COLUMNS, POUR_SHEET_ROWS } from "./saucePourFrames.js";

test("the burger is closed at both ends, and only the end has sauce", () => {
  const start = getBurgerStoryFrame(0);
  const end = getBurgerStoryFrame(1);

  for (const frame of [start, end]) {
    assert.equal(frame["--spread"], 0);
    assert.equal(frame["--steam-opacity"], 1);
    assert.equal(frame["--top-y"], "0cqi");
    assert.equal(frame["--word-opacity"], 1);
    assert.ok(parseFloat(frame["--bottle-y"]) < -100);
  }
  assert.equal(start["--sauce-opacity"], 0);
  assert.equal(end["--sauce-opacity"], 1);
  assert.equal(end["--swirl-opacity"], 0);
});

test("layers are fully apart and labelled before the sauce arrives", () => {
  const frame = getBurgerStoryFrame(0.35);
  assert.equal(frame["--spread"], 1);
  assert.equal(frame["--steam-opacity"], 0);
  assert.equal(frame["--labels-opacity"], 1);
  assert.equal(frame["--sauce-opacity"], 0);
  assert.equal(frame["--swirl-opacity"], 0);
});

test("the bun is aside and the bottle follows the poured sauce", () => {
  const frame = getBurgerStoryFrame(0.65);
  const nozzle = NOZZLE_POSITIONS[(NOZZLE_POSITIONS.length - 1) / 2];
  assert.equal(frame["--top-x"], "82cqi");
  assert.equal(frame["--bottle-x"], `${nozzle[0]}cqi`);
  assert.equal(frame["--bottle-y"], `${nozzle[1]}cqi`);
  assert.equal(frame["--spread"], 1);
});

test("every pour frame fits in the sheet", () => {
  assert.ok(NOZZLE_POSITIONS.length <= POUR_SHEET_COLUMNS * POUR_SHEET_ROWS);
});

test("only one set of links is reachable at a time", () => {
  for (let step = 0; step <= 100; step += 1) {
    const frame = getBurgerStoryFrame(step / 100);
    const visible = [frame["--intro-visibility"], frame["--outro-visibility"]].filter(
      (visibility) => visibility === "visible",
    );
    assert.ok(visible.length <= 1);
  }
});

test("reduced motion uses still moments", () => {
  assert.deepEqual([0, 0.3, 0.6, 1].map(getReducedMotionProgress), [0, 0.35, 0.69, 1]);
});

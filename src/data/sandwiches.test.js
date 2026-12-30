import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const sandwiches = JSON.parse(readFileSync(new URL("./sandwiches.json", import.meta.url), "utf8"));

const SIZE_IDS = ["single", "double", "triple"];

test("the menu has 6 to 10 sandwiches, each with a name, a description and a picture per size", () => {
  assert.ok(sandwiches.length >= 6 && sandwiches.length <= 10);
  assert.equal(new Set(sandwiches.map(({ id }) => id)).size, sandwiches.length);
  for (const { id, name, description, images } of sandwiches) {
    assert.ok(name && description, id);
    for (const sizeId of SIZE_IDS) {
      const { src, width, height } = images[sizeId];
      assert.ok(width > 0 && height > 0, src);
      assert.ok(existsSync(new URL(`../../public${src}`, import.meta.url)), src);
    }
  }
});

test("a single costs between 120 and 250", () => {
  for (const { id, price } of sandwiches) assert.ok(price >= 120 && price <= 250, id);
});

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BASE_PRICE,
  MAX_LAYERS,
  addLayer,
  countLayers,
  describeLayers,
  getBurgerPrice,
  isValidBurger,
  removeLayer,
} from "./burgerBuilder.js";

test("adds an ingredient on top without changing the original layers", () => {
  const layers = ["patty"];
  assert.deepEqual(addLayer(layers, "sauce"), ["patty", "sauce"]);
  assert.deepEqual(layers, ["patty"]);
});

test("stops at the layer limit and ignores unknown ingredients", () => {
  const fullBurger = Array(MAX_LAYERS).fill("patty");
  assert.equal(addLayer(fullBurger, "sauce"), fullBurger);
  assert.deepEqual(addLayer(["patty"], "glitter"), ["patty"]);
});

test("removes only the highest matching layer", () => {
  assert.deepEqual(removeLayer(["patty", "onion", "patty"], "patty"), ["patty", "onion"]);
  assert.deepEqual(removeLayer(["patty"], "onion"), ["patty"]);
});

test("counts and prices repeated ingredients", () => {
  const layers = ["patty", "patty", "sauce"];
  assert.equal(countLayers(layers, "patty"), 2);
  assert.equal(getBurgerPrice(layers), BASE_PRICE + 60 + 60 + 10);
  assert.equal(getBurgerPrice([]), BASE_PRICE);
});

test("a burger needs at least one known layer and no more than the limit", () => {
  assert.ok(isValidBurger(["chicken", "jalapenos"]));
  assert.ok(!isValidBurger([]));
  assert.ok(!isValidBurger(["glitter"]));
  assert.ok(!isValidBurger(Array(MAX_LAYERS + 1).fill("patty")));
});

test("describes the layers in stacking order", () => {
  assert.equal(describeLayers(["chicken", "sauce"]), "Crispy chicken, House sauce");
});

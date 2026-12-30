import assert from "node:assert/strict";
import { test } from "node:test";
import {
  MAX_QUANTITY,
  addToCart,
  getCartCount,
  getCartTotal,
  getLineId,
  getLineSummary,
  getOrderDetails,
  parseCart,
  removeLine,
  setLineQuantity,
} from "./cart.js";

const smash = { sandwichId: "the-smash", sizeId: "single", extraIds: [], quantity: 1 };
const doubleMeal = { ...smash, sizeId: "double", extraIds: ["fries", "pepsi"], quantity: 2 };

test("size and extras add to the sandwich price", () => {
  assert.equal(getOrderDetails(smash).unitPrice, 150);
  assert.equal(getOrderDetails(doubleMeal).unitPrice, 150 + 60 + 40 + 25);
});

test("the same choice shares a line, whatever order the extras were picked in", () => {
  const cart = addToCart([doubleMeal], { ...doubleMeal, extraIds: ["pepsi", "fries"] });
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 4);
  assert.equal(addToCart(cart, smash).length, 2);
});

test("a custom burger is priced by its layers and keeps its stacking order", () => {
  const burger = { layers: ["chicken", "jalapenos"], quantity: 1 };
  const { title, note, unitPrice } = getLineSummary(burger);
  assert.equal(title, "Your own burger");
  assert.equal(note, "Crispy chicken, Spicy jalapeños");
  assert.equal(unitPrice, 70 + 60 + 15);

  const cart = addToCart(addToCart([smash], burger), burger);
  assert.equal(cart.length, 2);
  assert.equal(getCartTotal(cart), 150 + 145 * 2);
  assert.equal(addToCart(cart, { layers: ["jalapenos", "chicken"], quantity: 1 }).length, 3);
  assert.deepEqual(addToCart([], { layers: [], quantity: 1 }), []);
});

test("counts and totals every line", () => {
  const cart = [smash, doubleMeal];
  assert.equal(getCartCount(cart), 3);
  assert.equal(getCartTotal(cart), 150 + 275 * 2);
  assert.equal(getCartTotal([]), 0);
});

test("quantity stays between one and the limit", () => {
  assert.equal(setLineQuantity([smash], getLineId(smash), 0)[0].quantity, 1);
  assert.equal(addToCart([smash], { ...smash, quantity: 99 })[0].quantity, MAX_QUANTITY);
});

test("removes only the chosen line", () => {
  assert.deepEqual(removeLine([smash, doubleMeal], getLineId(smash)), [doubleMeal]);
});

test("ignores orders that are not on the menu", () => {
  assert.deepEqual(addToCart([], { ...smash, sandwichId: "pizza" }), []);
});

test("a stored cart survives only where it is valid", () => {
  const customBurger = { layers: ["patty", "sauce"], quantity: 1 };
  const stored = [
    doubleMeal,
    customBurger,
    { layers: ["glitter"], quantity: 1 },
    { layers: "patty", quantity: 1 },
    { ...smash, sandwichId: "pizza" },
    { ...smash, extraIds: ["gold"] },
    { ...smash, quantity: "2" },
    null,
  ];
  assert.deepEqual(parseCart(JSON.stringify(stored)), [doubleMeal, customBurger]);
  assert.deepEqual(parseCart("{broken"), []);
  assert.deepEqual(parseCart(null), []);
});

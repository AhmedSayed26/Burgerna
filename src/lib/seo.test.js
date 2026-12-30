import assert from "node:assert/strict";
import { test } from "node:test";
import { SANDWICHES, getOrderDetails } from "./cart.js";
import { getHomeJsonLd, getMenuJsonLd, getSiteUrl } from "./seo.js";

const SITE_URL = "https://example.com";

test("the site URL prefers SITE_URL, then the Vercel domain, then localhost", () => {
  const vercel = { VERCEL_PROJECT_PRODUCTION_URL: "shop.example.app" };
  assert.equal(getSiteUrl({ SITE_URL: "https://example.com/", ...vercel }), SITE_URL);
  assert.equal(getSiteUrl(vercel), "https://shop.example.app");
  assert.equal(getSiteUrl({}), "http://localhost:3000");
});

test("the menu data lists every sandwich at the price the cart charges", () => {
  const items = getMenuJsonLd(SITE_URL).hasMenuSection.hasMenuItem;
  assert.deepEqual(items.map(({ name }) => name), SANDWICHES.map(({ name }) => name));

  const sizeIds = ["single", "double", "triple"];
  items.forEach(({ offers }, index) => {
    const cartPrices = sizeIds.map(
      (sizeId) =>
        getOrderDetails({ sandwichId: SANDWICHES[index].id, sizeId, extraIds: [] }).unitPrice,
    );
    assert.deepEqual(offers.map(({ price }) => price), cartPrices);
  });
});

test("the home data points to the menu page with absolute URLs", () => {
  const restaurant = getHomeJsonLd(SITE_URL)["@graph"].find((node) => node["@type"] === "Restaurant");
  assert.equal(restaurant.hasMenu, "https://example.com/menu");
  assert.ok(restaurant.image.startsWith("https://example.com/images/"));
});

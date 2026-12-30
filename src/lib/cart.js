import orderOptions from "../data/orderOptions.json" with { type: "json" };
import sandwiches from "../data/sandwiches.json" with { type: "json" };
import { describeLayers, getBurgerPrice, isValidBurger } from "./burgerBuilder.js";

export const { sizes: SIZES, extras: EXTRAS } = orderOptions;
export const SANDWICHES = sandwiches;
export const DEFAULT_SIZE_ID = SIZES[0].id;
export const MAX_QUANTITY = 20;

const findById = (options, id) => options.find((option) => option.id === id);

function clampQuantity(quantity) {
  return Math.min(MAX_QUANTITY, Math.max(1, quantity));
}

/** Resolves the ids of an order to menu entries, or null when one is not on the menu. */
export function getOrderDetails({ sandwichId, sizeId, extraIds }) {
  const sandwich = findById(SANDWICHES, sandwichId);
  const size = findById(SIZES, sizeId);
  const extras = EXTRAS.filter(({ id }) => extraIds.includes(id));
  if (!sandwich || !size || extras.length !== extraIds.length) return null;

  const unitPrice = extras.reduce(
    (total, { price }) => total + price,
    sandwich.price + size.price,
  );
  return { sandwich, size, extras, unitPrice };
}

/**
 * What the cart shows for a line, or null when it cannot be ordered.
 * A line is either a menu sandwich ({ sandwichId, sizeId, extraIds }) or a custom burger ({ layers }).
 */
export function getLineSummary(line) {
  if (line.layers) {
    if (!isValidBurger(line.layers)) return null;
    return {
      title: "Your own burger",
      note: describeLayers(line.layers),
      unitPrice: getBurgerPrice(line.layers),
      layers: line.layers,
    };
  }

  const details = getOrderDetails(line);
  if (!details) return null;
  const { sandwich, size, extras, unitPrice } = details;
  return {
    title: `${size.name} ${sandwich.name}`,
    note: extras.length > 0 ? `With ${extras.map(({ name }) => name).join(", ")}` : null,
    unitPrice,
    image: sandwich.images[size.id],
  };
}

/** Orders for exactly the same thing share one cart line. */
export function getLineId({ sandwichId, sizeId, extraIds, layers }) {
  if (layers) return ["custom", ...layers].join("|");
  return [sandwichId, sizeId, ...extraIds.toSorted()].join("|");
}

export function addToCart(cart, order) {
  if (!getLineSummary(order)) return cart;
  const lineId = getLineId(order);
  const existingLine = cart.find((line) => getLineId(line) === lineId);
  if (!existingLine) return [...cart, { ...order, quantity: clampQuantity(order.quantity) }];
  return setLineQuantity(cart, lineId, existingLine.quantity + order.quantity);
}

export function setLineQuantity(cart, lineId, quantity) {
  return cart.map((line) =>
    getLineId(line) === lineId ? { ...line, quantity: clampQuantity(quantity) } : line,
  );
}

export function removeLine(cart, lineId) {
  return cart.filter((line) => getLineId(line) !== lineId);
}

export function getCartCount(cart) {
  return cart.reduce((count, { quantity }) => count + quantity, 0);
}

export function getCartTotal(cart) {
  return cart.reduce((total, line) => total + getLineSummary(line).unitPrice * line.quantity, 0);
}

/** Reads a stored cart, dropping anything malformed or no longer on the menu. */
export function parseCart(storedCart) {
  let lines;
  try {
    lines = JSON.parse(storedCart);
  } catch {
    return [];
  }
  if (!Array.isArray(lines)) return [];

  return lines
    .filter(
      (line) =>
        Number.isInteger(line?.quantity) &&
        (Array.isArray(line.layers) || Array.isArray(line.extraIds)) &&
        getLineSummary(line),
    )
    .map(({ sandwichId, sizeId, extraIds, layers, quantity }) => ({
      ...(layers ? { layers } : { sandwichId, sizeId, extraIds }),
      quantity: clampQuantity(quantity),
    }));
}

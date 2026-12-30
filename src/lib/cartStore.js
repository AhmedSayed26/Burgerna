import { parseCart } from "./cart";

const STORAGE_KEY = "burger-cart";
const EMPTY_CART = [];

const listeners = new Set();
let cart = null;

function readStoredCart() {
  try {
    return parseCart(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    // Storage can be blocked; the cart then lasts until the page is closed.
    return EMPTY_CART;
  }
}

function notifyListeners() {
  for (const listener of listeners) listener();
}

function handleStorage(event) {
  if (event.key !== null && event.key !== STORAGE_KEY) return;
  cart = readStoredCart();
  notifyListeners();
}

export function subscribeToCart(listener) {
  if (listeners.size === 0) window.addEventListener("storage", handleStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
}

export function getCart() {
  cart ??= readStoredCart();
  return cart;
}

export function getServerCart() {
  return EMPTY_CART;
}

/** @param {(cart: object[]) => object[]} update */
export function updateCart(update) {
  cart = update(getCart());
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Same as above: keep the cart in memory.
  }
  notifyListeners();
}

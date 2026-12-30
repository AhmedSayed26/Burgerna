/** Prices in EGP. Placeholder values until the real menu is available. */
export const BASE_PRICE = 70;
export const MAX_LAYERS = 8;

export const INGREDIENTS = [
  { id: "patty", name: "Smashed beef & cheddar", price: 60 },
  { id: "chicken", name: "Crispy chicken", price: 60 },
  { id: "lettuce", name: "Crisp lettuce", price: 10 },
  { id: "onion", name: "Red onion", price: 10 },
  { id: "pickles", name: "Pickles", price: 10 },
  { id: "jalapenos", name: "Spicy jalapeños", price: 15 },
  { id: "sauce", name: "House sauce", price: 10 },
];

/** Ingredient ids from the bottom of the burger to the top. */
export const STARTER_LAYERS = ["pickles", "patty", "lettuce", "sauce"];

const PRICE_BY_ID = new Map(INGREDIENTS.map(({ id, price }) => [id, price]));
const NAME_BY_ID = new Map(INGREDIENTS.map(({ id, name }) => [id, name]));

export function addLayer(layers, ingredientId) {
  if (layers.length >= MAX_LAYERS || !PRICE_BY_ID.has(ingredientId)) return layers;
  return [...layers, ingredientId];
}

/** Removes the highest layer of the given ingredient. */
export function removeLayer(layers, ingredientId) {
  const layerIndex = layers.lastIndexOf(ingredientId);
  return layerIndex === -1 ? layers : layers.toSpliced(layerIndex, 1);
}

export function countLayers(layers, ingredientId) {
  return layers.filter((layerId) => layerId === ingredientId).length;
}

export function isValidBurger(layers) {
  return layers.length > 0 && layers.length <= MAX_LAYERS && layers.every((id) => PRICE_BY_ID.has(id));
}

/** Ingredient names from the bottom of the burger to the top. */
export function describeLayers(layers) {
  return layers.map((id) => NAME_BY_ID.get(id)).join(", ");
}

export function getBurgerPrice(layers) {
  return layers.reduce((total, id) => total + PRICE_BY_ID.get(id), BASE_PRICE);
}

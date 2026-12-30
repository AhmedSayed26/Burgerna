import { useSyncExternalStore } from "react";
import { getCart, getServerCart, subscribeToCart } from "@/lib/cartStore";

/** The cart lines, shared by every component and by other open tabs. */
export function useCart() {
  return useSyncExternalStore(subscribeToCart, getCart, getServerCart);
}

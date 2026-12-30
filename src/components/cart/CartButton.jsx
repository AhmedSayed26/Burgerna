"use client";

import { useRef } from "react";
import { useCart } from "@/hooks/useCart";
import { getCartCount } from "@/lib/cart";
import CartDrawer from "./CartDrawer";

export default function CartButton() {
  const drawerRef = useRef(null);
  const cart = useCart();
  const count = getCartCount(cart);

  return (
    <>
      <button
        type="button"
        aria-label={`Open cart, ${count} ${count === 1 ? "burger" : "burgers"}`}
        onClick={() => drawerRef.current?.showModal()}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white ps-3 pe-2 text-small font-semibold text-navy transition duration-200 ease-out-soft hover:bg-surface active:scale-97 sm:ps-4"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className="size-5" aria-hidden="true">
          <path d="M5 8h14l-1 12H6L5 8Z" />
          <path d="M9 10V6a3 3 0 0 1 6 0v4" strokeLinecap="round" />
        </svg>
        <span className="max-sm:hidden">Cart</span>
        <span className="grid h-7 min-w-7 place-items-center rounded-full bg-red px-1.5 text-white">
          {count}
        </span>
      </button>
      <CartDrawer ref={drawerRef} cart={cart} />
    </>
  );
}

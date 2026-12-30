"use client";

import Image from "next/image";
import { useId } from "react";
import BurgerStack from "@/components/burger/BurgerStack";
import Button from "@/components/shared/Button";
import Price from "@/components/shared/Price";
import QuantityStepper from "@/components/shared/QuantityStepper";
import {
  MAX_QUANTITY,
  getCartTotal,
  getLineId,
  getLineSummary,
  removeLine,
  setLineQuantity,
} from "@/lib/cart";
import { updateCart } from "@/lib/cartStore";
import { formatPrice } from "@/lib/price";
import styles from "./CartDrawer.module.css";

function CartLine({ line }) {
  const { title, note, unitPrice, image, layers } = getLineSummary(line);
  const lineId = getLineId(line);

  return (
    <li className="flex gap-4 border-b border-line py-4">
      <div className="grid size-20 shrink-0 place-items-center rounded-card bg-yellow p-2">
        {layers ? (
          <BurgerStack layers={layers} label="" imageSizes="64px" className="size-16" />
        ) : (
          <Image {...image} alt="" unoptimized className="max-h-16 w-auto object-contain" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-3 font-semibold">
          <h3>{title}</h3>
          <span className="shrink-0">{formatPrice(unitPrice * line.quantity)}</span>
        </div>
        {note && <p className="text-small text-muted">{note}</p>}
        <div className="mt-2 flex items-center justify-between gap-3">
          <QuantityStepper
            label={title}
            value={line.quantity}
            max={MAX_QUANTITY}
            onChange={(quantity) => updateCart((cart) => setLineQuantity(cart, lineId, quantity))}
          />
          <button
            type="button"
            aria-label={`Remove ${title}`}
            onClick={() => updateCart((cart) => removeLine(cart, lineId))}
            className="min-h-11 cursor-pointer px-2 text-small font-semibold underline underline-offset-4"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

export default function CartDrawer({ ref, cart }) {
  const titleId = useId();

  function closeDrawer() {
    ref.current?.close();
  }

  // The panel fills the dialog, so a click on the dialog itself is on the backdrop.
  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) closeDrawer();
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClick={handleBackdropClick}
      data-lenis-prevent
      className={styles.drawer}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <h2 id={titleId} className="font-display text-h2">
            Your cart
          </h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={closeDrawer}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-surface text-h3 transition hover:bg-line"
          >
            ×
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="grid flex-1 place-content-center justify-items-center gap-4 px-5 text-center">
            <p>Nothing here yet. Pick a burger and it will land here.</p>
            <Button href="/menu" onClick={closeDrawer}>
              See the menu
            </Button>
          </div>
        ) : (
          <>
            <ul className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
              {cart.map((line) => (
                <CartLine key={getLineId(line)} line={line} />
              ))}
            </ul>
            <div className="grid gap-1 px-5 py-5 shadow-float">
              <div className="flex items-center justify-between" aria-live="polite">
                <span className="font-semibold">Total</span>
                <Price value={getCartTotal(cart)} />
              </div>
              <Button variant="primary" disabled>
                Checkout (coming soon)
              </Button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

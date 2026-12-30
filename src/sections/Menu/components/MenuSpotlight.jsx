"use client";

import Image from "next/image";
import { useState } from "react";
import Header from "@/components/layout/Header";
import Badge from "@/components/shared/Badge";
import Button from "@/components/shared/Button";
import QuantityStepper from "@/components/shared/QuantityStepper";
import { useAddedMessage } from "@/hooks/useAddedMessage";
import {
  DEFAULT_SIZE_ID,
  MAX_QUANTITY,
  SANDWICHES,
  SIZES,
  addToCart,
  getOrderDetails,
} from "@/lib/cart";
import { updateCart } from "@/lib/cartStore";
import { cx } from "@/lib/cx";
import { formatPrice } from "@/lib/price";
import { ExtrasPicker, SizePicker } from "./OrderOptions";
import SandwichPicker from "./SandwichPicker";
import styles from "./MenuSpotlight.module.css";

const FIRST_SANDWICH_ID = "the-smash";

const THEMES = {
  sky: { section: "bg-brand-light text-white", button: "accent" },
  brand: { section: "bg-brand text-white", button: "accent" },
  navy: { section: "bg-navy text-white", button: "accent" },
  red: { section: "bg-red text-white", button: "accent" },
  yellow: { section: "bg-yellow text-navy", button: "dark" },
  orange: { section: "bg-orange text-navy", button: "dark" },
};

const TAGS = {
  signature: { label: "Signature", variant: "sale" },
  spicy: { label: "Spicy", variant: "spicy" },
  vegetarian: { label: "Vegetarian", variant: "popular" },
};

const createOrder = (sandwichId) => ({
  sandwichId,
  sizeId: DEFAULT_SIZE_ID,
  extraIds: [],
  quantity: 1,
});

export default function MenuSpotlight() {
  const [order, setOrder] = useState(() => createOrder(FIRST_SANDWICH_ID));
  const { isJustAdded, showAdded, hideAdded } = useAddedMessage();

  const { sandwich, unitPrice } = getOrderDetails(order);
  const theme = THEMES[sandwich.theme];
  const tag = TAGS[sandwich.tag];
  const activeImage = sandwich.images[order.sizeId];
  const giantWord = sandwich.name.split(" ").at(-1);

  function updateOrder(changes) {
    setOrder((current) => ({ ...current, ...changes }));
    hideAdded();
  }

  function handleAdd() {
    updateCart((cart) => addToCart(cart, order));
    showAdded();
  }

  return (
    <section
      aria-labelledby="sandwich-name"
      className={cx(styles.spotlight, theme.section)}
    >
      <Header place="menu" />

      <div
        className={styles.stage}
        style={{ "--burger-ratio": activeImage.width / activeImage.height }}
      >
        <p
          key={sandwich.id}
          aria-hidden="true"
          className={styles.word}
          style={{ "--letters": giantWord.length }}
        >
          {giantWord}
        </p>
        {/* All three sizes are loaded, so switching between them is instant. */}
        {SIZES.map(({ id }) => (
          <Image
            key={`${sandwich.id}-${id}`}
            {...sandwich.images[id]}
            alt=""
            unoptimized
            loading="eager"
            data-active={id === order.sizeId}
            className={styles.burger}
          />
        ))}
      </div>

      <div className={styles.info} aria-live="polite">
        <h2 id="sandwich-name" className="font-display text-h2">
          {sandwich.name}
        </h2>
        <p>{sandwich.description}</p>
        {tag && <Badge variant={tag.variant}>{tag.label}</Badge>}
      </div>

      <div className={styles.picker}>
        <SandwichPicker
          selectedId={sandwich.id}
          onSelect={(sandwichId) => updateOrder(createOrder(sandwichId))}
        />
      </div>

      <div className={styles.order}>
        <SizePicker selectedId={order.sizeId} onSelect={(sizeId) => updateOrder({ sizeId })} />
        <ExtrasPicker
          selectedIds={order.extraIds}
          onChange={(extraIds) => updateOrder({ extraIds })}
        />
        <div className="flex items-center gap-2 max-lg:w-full">
          <QuantityStepper
            label={sandwich.name}
            value={order.quantity}
            max={MAX_QUANTITY}
            onChange={(quantity) => updateOrder({ quantity })}
            className="shrink-0 rounded-full bg-white p-0.5 text-navy"
          />
          <Button variant={theme.button} onClick={handleAdd} className="grow whitespace-nowrap lg:min-w-52">
            {isJustAdded ? "Added to cart" : `Add · ${formatPrice(unitPrice * order.quantity)}`}
          </Button>
          <span role="status" className="sr-only">
            {isJustAdded && `${order.quantity} ${sandwich.name} added to cart`}
          </span>
        </div>
      </div>
    </section>
  );
}

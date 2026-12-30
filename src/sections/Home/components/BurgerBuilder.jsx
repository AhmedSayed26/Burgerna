"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import BurgerStack from "@/components/burger/BurgerStack";
import { INGREDIENT_IMAGES } from "@/components/burger/ingredientImages";
import Header from "@/components/layout/Header";
import Button from "@/components/shared/Button";
import Price from "@/components/shared/Price";
import QuantityStepper from "@/components/shared/QuantityStepper";
import { useAddedMessage } from "@/hooks/useAddedMessage";
import {
  INGREDIENTS,
  MAX_LAYERS,
  STARTER_LAYERS,
  addLayer,
  countLayers,
  describeLayers,
  getBurgerPrice,
  removeLayer,
} from "@/lib/burgerBuilder";
import { addToCart } from "@/lib/cart";
import { updateCart } from "@/lib/cartStore";
import { createBuilderEntrance, flyLayerIn } from "@/motions/builderMotion";
import styles from "./BurgerBuilder.module.css";

const LEFT_SIDE_COUNT = 3;
/** Shared by the picker and the burger, so a new layer is already loaded when it flies in. */
const IMAGE_SIZES = "(min-width: 1536px) 576px, 416px";

function getStatus(layers) {
  if (layers.length === 0) return "Just the bun. Tap an ingredient to start.";
  if (layers.length >= MAX_LAYERS) return "That is as tall as it gets.";
  return `Tap an ingredient to stack it, up to ${MAX_LAYERS} layers.`;
}

export default function BurgerBuilder() {
  const sectionRef = useRef(null);
  const [layers, setLayers] = useState(STARTER_LAYERS);
  const { isJustAdded, showAdded, hideAdded } = useAddedMessage();
  const isFull = layers.length >= MAX_LAYERS;
  const isEmpty = layers.length === 0;
  const isSpicy = layers.includes("jalapenos");

  useEffect(() => createBuilderEntrance(sectionRef.current), []);

  function changeLayers(nextLayers) {
    setLayers(nextLayers);
    hideAdded();
  }

  function handleAdd(ingredientId) {
    if (isFull) return;
    // The new layer has to be in the page before it can be measured and moved.
    flushSync(() => changeLayers(addLayer(layers, ingredientId)));
    const section = sectionRef.current;
    flyLayerIn(
      [...section.querySelectorAll("[data-layer]")].at(-1),
      section.querySelector(`[data-ingredient="${ingredientId}"] img`),
    );
  }

  function handleCountChange(ingredientId, nextCount) {
    if (nextCount > countLayers(layers, ingredientId)) handleAdd(ingredientId);
    else changeLayers(removeLayer(layers, ingredientId));
  }

  function handleAddToCart() {
    updateCart((cart) => addToCart(cart, { layers, quantity: 1 }));
    showAdded();
  }

  return (
    <section
      ref={sectionRef}
      id="customize"
      aria-labelledby="customize-title"
      className="bg-brand text-navy"
    >
      <div data-scene data-spicy={isSpicy} className={styles.scene}>
        {/* The hero's header has scrolled away by now, and the cart has to stay in reach */}
        <Header place="builder" />

        <h2 id="customize-title" className={styles.title}>
          <span className="sr-only">Customize your burger</span>
          <span aria-hidden="true" data-word className="block">
            Yours
          </span>
        </h2>

        <BurgerStack
          layers={layers}
          label={
            isEmpty ? "Your burger: just the bun" : `Your burger, bottom to top: ${describeLayers(layers)}`
          }
          imageSizes={IMAGE_SIZES}
          className={styles.burger}
        />

        <ul className={styles.ingredients}>
          {INGREDIENTS.map(({ id, name, price }, position) => {
            const count = countLayers(layers, id);
            return (
              <li
                key={id}
                data-ingredient={id}
                data-side={position < LEFT_SIDE_COUNT ? "left" : "right"}
                className={styles.ingredient}
              >
                {/* A larger tap target for the "+" below, which is the one announced and focused */}
                <button
                  type="button"
                  aria-hidden="true"
                  tabIndex={-1}
                  disabled={isFull}
                  onClick={() => handleAdd(id)}
                  className={styles.picture}
                >
                  <Image src={INGREDIENT_IMAGES[id]} alt="" sizes={IMAGE_SIZES} />
                </button>
                <h3 className="text-small leading-tight font-semibold">
                  {name} <span className="font-normal whitespace-nowrap">+{price}</span>
                </h3>
                <QuantityStepper
                  label={name}
                  value={count}
                  min={0}
                  max={isFull ? count : MAX_LAYERS}
                  onChange={(nextCount) => handleCountChange(id, nextCount)}
                  className="rounded-full bg-white p-0.5 text-navy"
                />
              </li>
            );
          })}
        </ul>

        <div className={styles.order}>
          <div aria-live="polite">
            <Price value={getBurgerPrice(layers)} />
            <p className="text-small">{getStatus(layers)}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="outline" disabled={isEmpty} onClick={() => changeLayers([])}>
              Start over
            </Button>
            <Button
              variant={isSpicy ? "accent" : "dark"}
              disabled={isEmpty}
              onClick={handleAddToCart}
              className="min-w-40"
            >
              {isJustAdded ? "Added to cart" : "Add to cart"}
            </Button>
          </div>
          <span role="status" className="sr-only">
            {isJustAdded && "Your own burger was added to cart"}
          </span>
        </div>
      </div>
    </section>
  );
}

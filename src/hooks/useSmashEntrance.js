import { useEffect } from "react";
import { REDUCED_MOTION_QUERY } from "@/lib/reducedMotion";
import {
  BURGER_ENTRANCE,
  LANDING_MS,
  SPLASH_MS,
  WORD_ENTRANCE,
  createSplashDrops,
  getSplashDrop,
} from "@/motions/smashEntrance";

/** Slow connections see the burger after this long, even if a layer is still loading. */
const IMAGE_WAIT_MS = 2000;

function waitForImages(container) {
  const images = [...container.querySelectorAll('img[loading="eager"]')];
  const decoded = Promise.allSettled(images.map((image) => image.decode()));
  const timeout = new Promise((resolve) => setTimeout(resolve, IMAGE_WAIT_MS));
  return Promise.race([decoded, timeout]);
}

function drawDrop(context, { x, y, angle, opacity }, radius) {
  context.save();
  context.globalAlpha = opacity;
  context.translate(x, y);
  context.rotate(angle);
  const water = context.createLinearGradient(0, -radius, 0, radius);
  water.addColorStop(0, "rgb(255 255 255 / 0.95)");
  water.addColorStop(0.5, "rgb(160 200 255 / 0.5)");
  water.addColorStop(1, "rgb(225 240 255 / 0.9)");
  context.fillStyle = water;
  context.beginPath();
  context.ellipse(0, 0, radius * 1.25, radius, 0, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

/** Plays one splash from the burger's base, then leaves the canvas empty. */
function playSplash(canvas, burger) {
  const context = canvas.getContext("2d");
  const canvasBox = canvas.getBoundingClientRect();
  const burgerBox = burger.getBoundingClientRect();
  const pixelRatio = Math.min(window.devicePixelRatio, 2);
  const originX = burgerBox.left + burgerBox.width / 2 - canvasBox.left;
  const originY = burgerBox.bottom - canvasBox.top;
  const drops = createSplashDrops();
  const startTime = performance.now();

  canvas.width = canvasBox.width * pixelRatio;
  canvas.height = canvasBox.height * pixelRatio;
  context.scale(pixelRatio, pixelRatio);

  function update(time) {
    const elapsed = Math.max(0, time - startTime);
    context.clearRect(0, 0, canvasBox.width, canvasBox.height);
    if (elapsed >= SPLASH_MS) return;
    for (const drop of drops) {
      const { x, y, angle, opacity } = getSplashDrop(drop, elapsed);
      drawDrop(
        context,
        {
          x: originX + x * burgerBox.width,
          y: originY + y * burgerBox.width,
          angle,
          opacity,
        },
        drop.radius * burgerBox.width,
      );
    }
    requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/**
 * Drops the burger into place once, when the page opens at the top.
 * The stage starts with data-entrance="waiting", which hides the burger until then.
 */
export function useSmashEntrance({ stageRef, burgerRef, wordRef, splashRef }) {
  useEffect(() => {
    const stage = stageRef.current;
    const burger = burgerRef.current;
    if (!stage || !burger || stage.dataset.entrance !== "waiting") return undefined;

    let isCancelled = false;
    let splashTimer = 0;

    async function playEntrance() {
      await waitForImages(burger);
      if (isCancelled) return;
      stage.dataset.entrance = "done";

      const isAtTop = stage.getBoundingClientRect().top >= 0 && window.scrollY < 40;
      if (!isAtTop || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

      burger.animate(BURGER_ENTRANCE.keyframes, BURGER_ENTRANCE.options);
      wordRef.current?.animate(WORD_ENTRANCE.keyframes, WORD_ENTRANCE.options);
      splashTimer = setTimeout(() => {
        if (splashRef.current) playSplash(splashRef.current, burger);
      }, LANDING_MS);
    }

    playEntrance();
    return () => {
      isCancelled = true;
      clearTimeout(splashTimer);
    };
  }, [stageRef, burgerRef, wordRef, splashRef]);
}

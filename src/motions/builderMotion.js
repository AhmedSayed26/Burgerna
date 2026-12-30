import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { REDUCED_MOTION_QUERY } from "@/lib/reducedMotion";

gsap.registerPlugin(ScrollTrigger);

/** Same breakpoint as the orbit layout in BurgerBuilder.module.css. */
const ORBIT_QUERY = "(min-width: 1024px)";

/**
 * Opens the scene from a circle and brings the ingredients in, tied to the scroll.
 * Returns a function that undoes everything.
 */
export function createBuilderEntrance(section) {
  const media = gsap.matchMedia(section);

  media.add(
    { isOrbit: ORBIT_QUERY, isReduced: REDUCED_MOTION_QUERY, isAny: "all" },
    ({ conditions: { isOrbit, isReduced } }) => {
      if (isReduced) return;

      const flyDistance = isOrbit ? window.innerWidth * 0.3 : 0;
      const isOnLeft = (ingredient) => ingredient.dataset.side === "left";

      gsap
        .timeline({
          scrollTrigger: { trigger: section, start: "top 80%", end: "top 5%", scrub: 0.6 },
        })
        .fromTo(
          "[data-scene]",
          { clipPath: "circle(5% at 50% 45%)" },
          { clipPath: "circle(100% at 50% 45%)", duration: 1.7, ease: "power1.in" },
        )
        .from("[data-word]", { yPercent: 60, autoAlpha: 0, duration: 0.5 }, 0.6)
        .from(
          "[data-ingredient]",
          {
            x: (index, ingredient) => (isOnLeft(ingredient) ? -flyDistance : flyDistance),
            y: isOrbit ? 0 : 80,
            rotation: (index) => (isOrbit ? (index % 2 ? 60 : -60) : 0),
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: "back.out(1.4)",
          },
          0.9,
        );
    },
  );

  return () => media.revert();
}

/** Flies a freshly added layer from its ingredient into its place in the burger. */
export function flyLayerIn(layer, ingredientImage) {
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

  const layerImage = layer.querySelector("img");
  const from = ingredientImage.getBoundingClientRect();
  const to = layerImage.getBoundingClientRect();

  gsap.set(layer, { zIndex: 1 });
  gsap.from(layerImage, {
    x: from.left + from.width / 2 - (to.left + to.width / 2),
    y: from.top + from.height / 2 - (to.top + to.height / 2),
    scale: from.width / to.width,
    rotation: from.left < to.left ? -30 : 30,
    duration: 0.55,
    ease: "power2.inOut",
    clearProps: "transform",
    onComplete: () => gsap.set(layer, { clearProps: "zIndex" }),
  });
}

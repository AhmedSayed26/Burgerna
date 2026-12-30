import Image from "next/image";
import bottomBun from "@/assets/burger/bottom-bun.webp";
import topBun from "@/assets/burger/top-bun.webp";
import { cx } from "@/lib/cx";
import { INGREDIENT_IMAGES } from "./ingredientImages";
import styles from "./BurgerStack.module.css";

/** In % of the stack's width: `rise` is the height a layer adds, `overhang` how far it hangs below. */
const LAYER_SIZES = {
  patty: { width: 97, rise: 27, overhang: 0 },
  chicken: { width: 98, rise: 25, overhang: 0 },
  lettuce: { width: 104, rise: 9, overhang: 6 },
  onion: { width: 84, rise: 6, overhang: 3 },
  pickles: { width: 80, rise: 7, overhang: 2 },
  jalapenos: { width: 84, rise: 7, overhang: 2 },
  sauce: { width: 86, rise: 5, overhang: 12 },
};
const BOTTOM_BUN_RISE = 18;
const TOP_BUN_HEIGHT = 36;

/** The burger fills its box, so `className` must give it a width and a height. */
export default function BurgerStack({ layers, label, imageSizes, className }) {
  const placedLayers = layers.map((id, position) => ({
    id,
    key: `${id}-${layers.slice(0, position).filter((earlierId) => earlierId === id).length}`,
    bottom:
      BOTTOM_BUN_RISE -
      LAYER_SIZES[id].overhang +
      layers.slice(0, position).reduce((height, layerId) => height + LAYER_SIZES[layerId].rise, 0),
  }));
  const topBunBottom =
    BOTTOM_BUN_RISE + layers.reduce((height, id) => height + LAYER_SIZES[id].rise, 0);
  const totalHeight = topBunBottom + TOP_BUN_HEIGHT;

  return (
    <div role="img" aria-label={label} className={cx(styles.frame, className)}>
      <div className={styles.measure}>
        <div className={styles.stack} style={{ "--stack-height": totalHeight }}>
          <Image src={bottomBun} alt="" sizes={imageSizes} className={styles.bottomBun} />
          {placedLayers.map(({ id, key, bottom }) => (
            <div
              key={key}
              data-layer
              className={styles.layer}
              style={{ width: `${LAYER_SIZES[id].width}cqi`, "--layer-bottom": `${-bottom}cqi` }}
            >
              <Image src={INGREDIENT_IMAGES[id]} alt="" sizes={imageSizes} />
            </div>
          ))}
          <div className={styles.layer} style={{ width: "92cqi", "--layer-bottom": `${-topBunBottom}cqi` }}>
            <Image src={topBun} alt="" sizes={imageSizes} />
          </div>
        </div>
      </div>
    </div>
  );
}

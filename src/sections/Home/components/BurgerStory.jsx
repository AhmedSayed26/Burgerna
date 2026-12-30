"use client";

import Image from "next/image";
import { useRef } from "react";
import bottomBun from "@/assets/burger/bottom-bun.webp";
import lettuceOnion from "@/assets/burger/lettuce-onion.webp";
import onionRing from "@/assets/burger/onion-ring.webp";
import patty from "@/assets/burger/patty.webp";
import pickleSlice from "@/assets/burger/pickle-slice.webp";
import pickles from "@/assets/burger/pickles.webp";
import sauce from "@/assets/burger/sauce.webp";
import saucePour from "@/assets/burger/sauce-pour.webp";
import sauceBottle from "@/assets/burger/sauce-bottle.webp";
import topBun from "@/assets/burger/top-bun.webp";
import Header from "@/components/layout/Header";
import Button from "@/components/shared/Button";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useSmashEntrance } from "@/hooks/useSmashEntrance";
import { useSteam } from "@/hooks/useSteam";
import { getBurgerStoryFrame, getReducedMotionProgress } from "@/motions/burgerStoryTimeline";
import { POUR_SHEET_COLUMNS } from "@/motions/saucePourFrames";
import styles from "./BurgerStory.module.css";

const LAYERS = [
  { name: "bottom", image: bottomBun, label: "Toasted base" },
  { name: "pickles", image: pickles, label: "Pickles" },
  { name: "patty", image: patty, label: "Smashed beef & cheddar" },
  { name: "greens", image: lettuceOnion, label: "Lettuce & red onion" },
  { name: "sauce", image: sauce },
  { name: "top", image: topBun, label: "Brioche bun" },
];

const FLOATING_INGREDIENTS = [
  { name: "onionStart", image: onionRing },
  { name: "pickleStart", image: pickleSlice },
  { name: "onionEnd", image: onionRing },
  { name: "pickleEnd", image: pickleSlice },
];

export default function BurgerStory() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const wordRef = useRef(null);
  const burgerRef = useRef(null);
  const steamRef = useRef(null);
  const splashRef = useRef(null);

  useSmashEntrance({ stageRef, burgerRef, wordRef, splashRef });
  useSteam(steamRef);

  useScrollProgress(sectionRef, (progress, { isReducedMotion }) => {
    const frame = getBurgerStoryFrame(
      isReducedMotion ? getReducedMotionProgress(progress) : progress,
    );
    for (const [property, setting] of Object.entries(frame)) {
      stageRef.current?.style.setProperty(property, setting);
    }
  });

  return (
    <section ref={sectionRef} aria-labelledby="hero-title" className={styles.story}>
      <div
        ref={stageRef}
        className={styles.stage}
        style={getBurgerStoryFrame(0)}
        data-entrance="waiting"
      >
        <Header />

        <h1 ref={wordRef} id="hero-title" className={styles.word}>
          Smash
          <span className="sr-only"> burgers, stacked your way</span>
        </h1>

        {FLOATING_INGREDIENTS.map(({ name, image }) => (
          <div key={name} className={`${styles.floating} ${styles[name]}`}>
            <Image src={image} alt="" sizes="140px" loading="eager" />
          </div>
        ))}

        <div className={styles.burger}>
          <div ref={burgerRef} className={styles.impact}>
            {LAYERS.map(({ name, image, label }) => (
              <div key={name} className={`${styles.layer} ${styles[name]}`}>
                <Image src={image} alt="" sizes="(min-width: 768px) 600px, 90vw" loading="eager" />
                {label && <span className={styles.label}>{label}</span>}
              </div>
            ))}
            <div className={styles.pour}>
              <div className={styles.swirl}>
                <Image
                  src={saucePour}
                  alt=""
                  unoptimized
                  style={{ width: `${POUR_SHEET_COLUMNS * 100}%` }}
                />
              </div>
              <div className={styles.bottle}>
                <Image src={sauceBottle} alt="" sizes="480px" />
              </div>
            </div>
          </div>
          <canvas ref={steamRef} aria-hidden="true" className={styles.steam} />
        </div>
        <canvas ref={splashRef} aria-hidden="true" className={styles.splash} />

        <div className={`${styles.copy} ${styles.intro}`}>
          <p>Fresh beef, smashed thin on a hot grill and stacked while it sizzles.</p>
          <div className={styles.actions}>
            <Button href="/menu" variant="accent">
              Order now
            </Button>
            <Button href="#customize" variant="outline">
              Build your burger
            </Button>
          </div>
        </div>

        <p className={`${styles.caption} ${styles.layersCaption}`}>Nothing to hide.</p>
        <p className={`${styles.caption} ${styles.pourCaption}`}>Now, the house sauce.</p>

        <div className={`${styles.copy} ${styles.outro}`}>
          <p>That is ours. Now make it yours.</p>
          <div className={styles.actions}>
            <Button href="#customize" variant="accent">
              Customize it
            </Button>
            <Button href="/menu" variant="outline">
              Order now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

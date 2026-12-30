import { useEffect, useEffectEvent } from "react";
import { clamp } from "@/lib/math";
import { REDUCED_MOTION_QUERY } from "@/lib/reducedMotion";

const SMOOTHING_MS = 110;
const SETTLED_DISTANCE = 0.0004;

/**
 * Reports how far a tall section has scrolled past the viewport, from 0 to 1.
 * Calls back outside React rendering, and only while the value is changing.
 *
 * @param {React.RefObject<HTMLElement>} sectionRef Section taller than the viewport.
 * @param {(progress: number, options: { isReducedMotion: boolean }) => void} onProgress
 */
export function useScrollProgress(sectionRef, onProgress) {
  const reportProgress = useEffectEvent(onProgress);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    let frameId = 0;
    let previousTime = 0;
    let displayed = null;

    function readTarget() {
      const { top, height } = section.getBoundingClientRect();
      const scrollable = height - window.innerHeight;
      return scrollable > 0 ? clamp(-top / scrollable) : 0;
    }

    function update(time) {
      const target = readTarget();
      const isReducedMotion = motionQuery.matches;
      const elapsed = Math.min(time - previousTime, 64);
      previousTime = time;

      const shouldSnap =
        displayed === null ||
        isReducedMotion ||
        Math.abs(target - displayed) < SETTLED_DISTANCE;
      displayed = shouldSnap
        ? target
        : displayed + (target - displayed) * (1 - Math.exp(-elapsed / SMOOTHING_MS));

      reportProgress(displayed, { isReducedMotion });
      frameId = displayed === target ? 0 : requestAnimationFrame(update);
    }

    function requestUpdate() {
      if (frameId) return;
      previousTime = performance.now();
      frameId = requestAnimationFrame(update);
    }

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    motionQuery.addEventListener("change", requestUpdate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      motionQuery.removeEventListener("change", requestUpdate);
    };
  }, [sectionRef]);
}

import { useEffect } from "react";
import { clamp } from "@/lib/math";
import { REDUCED_MOTION_QUERY } from "@/lib/reducedMotion";
import { createSteamRenderer } from "@/motions/steamRenderer";

/** Steam is soft, so few pixels and 30 frames a second are enough. */
const RESOLUTION = 0.6;
const FRAME_MS = 32;
const MAX_PUSH = 0.16;

/**
 * Animates steam on a canvas while it is on screen, and lets the pointer push it.
 * Nothing is drawn when the user prefers reduced motion.
 *
 * @param {React.RefObject<HTMLCanvasElement>} canvasRef
 */
export function useSteam(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia(REDUCED_MOTION_QUERY).matches) return undefined;

    const renderer = createSteamRenderer(canvas);
    if (!renderer) return undefined;

    let frameId = 0;
    let previousTime = 0;
    let hoverPoint = null;
    const pointer = { x: 0, y: -2 };
    const push = { x: 0, y: 0 };

    function followPointer() {
      let moveX = 0;
      let moveY = 0;
      if (hoverPoint) {
        const { left, top, width, height } = canvas.getBoundingClientRect();
        const x = ((hoverPoint.x - left) / width - 0.5) * 1.7;
        const y = ((hoverPoint.y - top) / height) * 1.5 - 0.55;
        moveX = x - pointer.x;
        moveY = y - pointer.y;
        pointer.x = x;
        pointer.y = y;
      }
      push.x = clamp(push.x * 0.93 + moveX * 0.25, -MAX_PUSH, MAX_PUSH);
      push.y = clamp(push.y * 0.93 + moveY * 0.25, -MAX_PUSH, MAX_PUSH);
    }

    function update(time) {
      frameId = requestAnimationFrame(update);
      if (time - previousTime < FRAME_MS) return;
      previousTime = time;
      // The scroll story hides the steam while the burger is apart.
      if (getComputedStyle(canvas).opacity === "0") return;
      followPointer();
      renderer.draw({ seconds: time / 1000, pointer, push });
    }

    function handlePointerMove({ clientX, clientY }) {
      hoverPoint = { x: clientX, y: clientY };
    }

    const resizeObserver = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * RESOLUTION));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * RESOLUTION));
      previousTime = 0;
    });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frameId);
      if (entry.isIntersecting) frameId = requestAnimationFrame(update);
    });

    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      renderer.dispose();
    };
  }, [canvasRef]);
}

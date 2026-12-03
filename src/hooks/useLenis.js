import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

/**
 * Initializes a single, app-wide Lenis instance and synchronizes it with
 * GSAP's ScrollTrigger. Safe to call from multiple components — only the
 * first mount creates the instance; subsequent mounts reuse it.
 */
export const useLenis = () => {
  const rafId = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!lenisInstance) {
      lenisInstance = new Lenis({
        duration: prefersReduced ? 0.1 : 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: !prefersReduced,
        touchMultiplier: 1.4,
        wheelMultiplier: 1,
      });

      lenisInstance.on("scroll", ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenisInstance?.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      // Intentionally do not destroy the shared instance on unmount of a
      // single component — it is owned by the application root.
    };
  }, []);

  return lenisInstance;
};

/** Call once from the app root to tear down Lenis (not typically needed in an SPA). */
export const destroyLenis = () => {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
};

export const getLenis = () => lenisInstance;

export default useLenis;

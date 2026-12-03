import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Runs a GSAP animation callback scoped to a ref via gsap.context, so every
 * tween/ScrollTrigger created inside is automatically cleaned up on unmount
 * (and safely re-created on dependency changes). This is the primary way
 * components should hook into GSAP + ScrollTrigger.
 *
 * @param {(ctx: { scope: HTMLElement, gsap: typeof gsap }) => void} callback
 * @param {Array} deps
 */
export const useScrollAnimation = (callback, deps = []) => {
  const scopeRef = useRef(null);

  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined;

    const ctx = gsap.context(() => {
      callback({ scope: scopeRef.current, gsap });
    }, scopeRef);

    // Give layout (images, fonts) a tick to settle, then refresh triggers.
    const refreshTimeout = setTimeout(() => ScrollTrigger.refresh(), 200);

    return () => {
      clearTimeout(refreshTimeout);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
};

export default useScrollAnimation;

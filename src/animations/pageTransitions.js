import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Panel wipes up to cover the viewport before a route change completes. */
export const coverPanel = (panelEl, onCovered) => {
  gsap.set(panelEl, { transform: "translateY(101%)" });
  return gsap.to(panelEl, {
    transform: "translateY(0%)",
    duration: 0.55,
    ease: "power4.inOut",
    onComplete: onCovered,
  });
};

/** Panel reveals the new page by wiping further upward and off-screen. */
export const revealPanel = (panelEl) => {
  return gsap.to(panelEl, {
    transform: "translateY(-101%)",
    duration: 0.6,
    ease: "power4.inOut",
    delay: 0.05,
    onComplete: () => {
      gsap.set(panelEl, { transform: "translateY(101%)" });
    },
  });
};

/** Simple fade+rise entrance for a freshly mounted page container.
 * IMPORTANT: clears the transform after animating. A lingering inline
 * `transform` on an ancestor of a pinned ScrollTrigger section changes that
 * element's containing block for position:fixed children, silently
 * breaking every pin/horizontal-scroll section nested inside it.
 */
export const pageEnter = (el) => {
  gsap.fromTo(
    el,
    { opacity: 0, y: 16 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      delay: 0.15,
      clearProps: "transform",
      onComplete: () => ScrollTrigger.refresh(),
    }
  );
};

export default { coverPanel, revealPanel, pageEnter };

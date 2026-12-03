import gsap from "gsap";

/**
 * Vertical parallax on an element relative to its scroll-triggered container.
 * distance: total px of travel (positive moves element down as user scrolls up into it)
 */
export const parallaxY = (element, opts = {}) => {
  const { trigger, distance = 120, scrub = true, start = "top bottom", end = "bottom top" } = opts;
  gsap.set(element, { y: -distance / 2 });
  return gsap.to(element, {
    y: distance / 2,
    ease: "none",
    scrollTrigger: {
      trigger: trigger || element,
      start,
      end,
      scrub,
    },
  });
};

/** Background scale-down parallax often used behind hero/section imagery. */
export const parallaxScale = (element, opts = {}) => {
  const { trigger, from = 1.25, to = 1, scrub = true, start = "top top", end = "bottom top" } = opts;
  gsap.set(element, { scale: from });
  return gsap.to(element, {
    scale: to,
    ease: "none",
    scrollTrigger: {
      trigger: trigger || element,
      start,
      end,
      scrub,
    },
  });
};

/** Subtle horizontal drift, used for decorative layers. */
export const parallaxX = (element, opts = {}) => {
  const { trigger, distance = 80, scrub = true, start = "top bottom", end = "bottom top" } = opts;
  gsap.set(element, { x: -distance / 2 });
  return gsap.to(element, {
    x: distance / 2,
    ease: "none",
    scrollTrigger: {
      trigger: trigger || element,
      start,
      end,
      scrub,
    },
  });
};

export default { parallaxY, parallaxScale, parallaxX };

import gsap from "gsap";

/** Clip-path reveal for images — grows from a centered slice to full frame. */
export const revealImage = (element, opts = {}) => {
  const { trigger, start = "top 80%", duration = 1.4, delay = 0 } = opts;
  gsap.set(element, {
    clipPath: "inset(18% 8% 18% 8% round 4px)",
    scale: 1.15,
  });
  return gsap.to(element, {
    clipPath: "inset(0% 0% 0% 0% round 0px)",
    scale: 1,
    duration,
    delay,
    ease: "power4.out",
    scrollTrigger: trigger ? { trigger, start } : undefined,
  });
};

/** Basic reveal-up for generic elements/cards. */
export const revealUp = (element, opts = {}) => {
  const {
    trigger,
    start = "top 88%",
    duration = 1,
    delay = 0,
    y = 40,
    stagger,
  } = opts;
  gsap.set(element, { opacity: 0, y });
  return gsap.to(element, {
    opacity: 1,
    y: 0,
    duration,
    delay,
    stagger,
    ease: "power3.out",
    scrollTrigger: trigger ? { trigger, start } : undefined,
  });
};

/** Scale-in reveal (slightly smaller -> normal), good for cards/images. */
export const revealScale = (element, opts = {}) => {
  const { trigger, start = "top 85%", duration = 1.2, delay = 0 } = opts;
  gsap.set(element, { opacity: 0, scale: 0.92 });
  return gsap.to(element, {
    opacity: 1,
    scale: 1,
    duration,
    delay,
    ease: "power3.out",
    scrollTrigger: trigger ? { trigger, start } : undefined,
  });
};

/** Horizontal wipe reveal for dividers / underlines. */
export const revealWipe = (element, opts = {}) => {
  const { trigger, start = "top 90%", duration = 1, delay = 0 } = opts;
  gsap.set(element, { scaleX: 0, transformOrigin: "left center" });
  return gsap.to(element, {
    scaleX: 1,
    duration,
    delay,
    ease: "power4.inOut",
    scrollTrigger: trigger ? { trigger, start } : undefined,
  });
};

export default { revealImage, revealUp, revealScale, revealWipe };

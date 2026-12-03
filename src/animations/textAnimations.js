import gsap from "gsap";

/**
 * Splits an element's text content into line-wrapped spans suitable
 * for a mask reveal, without any external SplitText dependency.
 * Expects the element's children to already be separated by <br /> or
 * to be a single line of text.
 */
export const splitLines = (element) => {
  if (!element) return [];
  const text = element.textContent;
  element.innerHTML = "";
  const words = text.split(" ");

  const line = document.createElement("span");
  line.className = "line-mask";
  const inner = document.createElement("span");
  inner.style.display = "inline-block";
  inner.style.willChange = "transform";
  inner.textContent = words.join(" ");
  line.appendChild(inner);
  element.appendChild(line);

  return [inner];
};

/**
 * Reveal heading lines (each a block-level element, e.g. one <div> per line)
 * with a clipped upward mask animation, staggered.
 */
export const revealHeadingLines = (lines, opts = {}) => {
  const { delay = 0, stagger = 0.09, duration = 1.1, trigger } = opts;

  const wrapped = lines.map((line) => {
    if (line.dataset.wrapped === "true") return line.firstChild;
    line.dataset.wrapped = "true";
    line.style.overflow = "hidden";
    line.style.display = "block";
    const inner = document.createElement("span");
    inner.style.display = "inline-block";
    inner.style.willChange = "transform";
    inner.innerHTML = line.innerHTML;
    line.innerHTML = "";
    line.appendChild(inner);
    return inner;
  });

  gsap.set(wrapped, { yPercent: 110, opacity: 0 });

  return gsap.to(wrapped, {
    yPercent: 0,
    opacity: 1,
    duration,
    ease: "power4.out",
    stagger,
    delay,
    scrollTrigger: trigger
      ? { trigger, start: "top 85%" }
      : undefined,
  });
};

/** Simple fade + rise for subtitle / paragraph text */
export const revealFadeUp = (target, opts = {}) => {
  const { delay = 0, duration = 1, y = 24, trigger, start = "top 88%" } = opts;
  gsap.set(target, { opacity: 0, y });
  return gsap.to(target, {
    opacity: 1,
    y: 0,
    duration,
    delay,
    ease: "power3.out",
    scrollTrigger: trigger ? { trigger, start } : undefined,
  });
};

/** Stagger-reveal a list of elements (e.g. nav items, list items) */
export const staggerReveal = (targets, opts = {}) => {
  const {
    delay = 0,
    duration = 0.8,
    stagger = 0.08,
    y = 30,
    trigger,
    start = "top 85%",
  } = opts;
  gsap.set(targets, { opacity: 0, y });
  return gsap.to(targets, {
    opacity: 1,
    y: 0,
    duration,
    stagger,
    delay,
    ease: "power3.out",
    scrollTrigger: trigger ? { trigger, start } : undefined,
  });
};

export default {
  splitLines,
  revealHeadingLines,
  revealFadeUp,
  staggerReveal,
};

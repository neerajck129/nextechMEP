import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Custom cursor for desktop pointer devices only. Automatically hidden on
 * touch devices via CSS (see .cursor-dot / .cursor-ring in index.css), and
 * skips its own JS work when a coarse pointer is detected.
 */
const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    setIsEnabled(isFine);
    if (!isFine) return undefined;

    const dotX = gsap.quickTo(dotRef.current, "x", { duration: 0.1, ease: "power3.out" });
    const dotY = gsap.quickTo(dotRef.current, "y", { duration: 0.1, ease: "power3.out" });
    const ringX = gsap.quickTo(ringRef.current, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(ringRef.current, "y", { duration: 0.45, ease: "power3.out" });

    const handleMove = (e) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const handleOver = (e) => {
      if (e.target.closest("[data-cursor-hover]")) setIsActive(true);
    };
    const handleOut = (e) => {
      if (e.target.closest("[data-cursor-hover]")) setIsActive(false);
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, []);

  if (!isEnabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div
        ref={ringRef}
        className={`cursor-ring ${isActive ? "is-active" : ""}`}
        aria-hidden="true"
      />
    </>
  );
};

export default CustomCursor;

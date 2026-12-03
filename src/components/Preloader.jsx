import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { siteData } from "../data/siteData";

/**
 * Full-screen preloader. Shown only once per session (on initial app load),
 * never on route transitions — App.jsx controls that by mounting this only
 * before the first paint of the site shell.
 */
const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const rootRef = useRef(null);
  const lineRef = useRef(null);
  const percentRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setProgress(100);
      finish();
      return undefined;
    }

    const counter = { value: 0 };
    const tl = gsap.timeline({
      onComplete: finish,
    });

    tl.to(counter, {
      value: 100,
      duration: 2.1,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.floor(counter.value)),
    }).to(
      rootRef.current,
      {
        yPercent: -100,
        duration: 0.9,
        ease: "power4.inOut",
      },
      "+=0.15"
    );

    return () => tl.kill();

    function finish() {
      onComplete?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (lineRef.current) {
      gsap.to(lineRef.current, {
        scaleX: progress / 100,
        duration: 0.3,
        ease: "power1.out",
      });
    }
  }, [progress]);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading NEXTECH MEP Solutions"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian text-cream"
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <p className="font-display text-fluid-xl font-semibold tracking-tightest2">
          {siteData.companyName}
        </p>
        <p className="text-fluid-xs font-body tracking-wide3 text-mist">
          {siteData.companySubtitle}
        </p>
      </div>

      <div className="absolute bottom-10 left-6 right-6 flex flex-col gap-3 sm:bottom-14 sm:left-14 sm:right-14">
        <div className="h-px w-full overflow-hidden bg-white/10">
          <div
            ref={lineRef}
            className="h-full w-full origin-left scale-x-0 bg-maroon-light"
          />
        </div>
        <div className="flex justify-between font-body text-fluid-xs text-steel">
          <span>LOADING EXPERIENCE</span>
          <span ref={percentRef} aria-hidden="true">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;

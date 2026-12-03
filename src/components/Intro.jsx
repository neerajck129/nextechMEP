import { useRef } from "react";
import gsap from "gsap";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { siteData } from "../data/siteData";

const STATEMENT =
  "Every great building depends on systems no one sees. We design the air you breathe, the power you rely on, and the water that flows — invisibly, reliably, precisely.";

const Intro = () => {
  const wordsRef = useRef([]);
  wordsRef.current = [];

  const addRef = (el) => el && wordsRef.current.push(el);

  const scopeRef = useScrollAnimation(({ scope }) => {
    gsap.set(wordsRef.current, { opacity: 0.18 });

    gsap.to(wordsRef.current, {
      opacity: 1,
      stagger: 0.02,
      ease: "none",
      scrollTrigger: {
        trigger: scope,
        start: "top 75%",
        end: "bottom 55%",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={scopeRef}
      className="relative bg-charcoal px-6 py-28 sm:px-10 sm:py-36 lg:px-14 lg:py-48"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-8 font-body text-fluid-xs uppercase tracking-wide3 text-maroon-light">
          {siteData.companyName} / {siteData.companySubtitle}
        </p>
        <p className="font-heading text-fluid-2xl font-medium leading-[1.15] tracking-tightest2 text-mist">
          {STATEMENT.split(" ").map((word, i) => (
            <span key={`${word}-${i}`} ref={addRef} className="mr-[0.28em] inline-block">
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default Intro;

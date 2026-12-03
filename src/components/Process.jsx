import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { revealUp } from "../animations/revealAnimations";
import { processSteps as defaultSteps } from "../data/processData";

gsap.registerPlugin(ScrollTrigger);

const Process = ({ steps = defaultSteps }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRefs = useRef([]);
  const numberRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const targets = [numberRef.current, titleRef.current, descRef.current, imageRef.current];
    gsap.fromTo(
      targets,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" }
    );
  }, [activeIndex]);

  const scopeRef = useScrollAnimation(({ scope }) => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const total = steps.length;

      const st = ScrollTrigger.create({
        trigger: scope,
        start: "top top",
        end: () => `+=${total * 90}%`,
        pin: ".process-pin",
        scrub: 0.4,
        onUpdate: (self) => {
          const index = Math.min(
            total - 1,
            Math.floor(self.progress * total)
          );
          setActiveIndex((current) => (current !== index ? index : current));
        },
      });

      return () => st.kill();
    });

    mm.add("(max-width: 1023px)", () => {
      revealUp(".process-mobile-step", {
        trigger: scope,
        stagger: 0,
        y: 40,
        start: "top 85%",
      });
      panelRefs.current.forEach((panel) => {
        if (!panel) return;
        gsap.fromTo(
          panel,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 85%" },
          }
        );
      });
      return undefined;
    });

    return () => mm.revert();
  }, [steps.length]);

  return (
    <section
      ref={scopeRef}
      id="process"
      className="relative bg-charcoal"
      aria-label="Our engineering process"
    >
      {/* Desktop pinned experience */}
      <div className="process-pin relative hidden h-screen items-center overflow-hidden px-14 lg:flex">
        <div className="pointer-events-none absolute inset-0 bg-glow-dark" aria-hidden="true" />

        <div className="relative z-2 mx-auto grid w-full max-w-[1600px] grid-cols-2 items-center gap-16">
          <div>
            <p className="mb-4 font-body text-fluid-xs uppercase tracking-wide3 text-maroon-light">
              From concept to completion
            </p>
            <div className="flex items-end gap-6">
              <span
                ref={numberRef}
                className="font-display text-[7rem] font-semibold leading-none text-maroon-light xl:text-[9rem]"
              >
                {steps[activeIndex].number}
              </span>
              <h3
                ref={titleRef}
                className="mb-3 font-display text-fluid-2xl font-semibold uppercase leading-[0.95] tracking-tightest2 text-cream"
              >
                {steps[activeIndex].title}
              </h3>
            </div>
            <p
              ref={descRef}
              className="mt-6 max-w-md font-body text-fluid-base text-mist"
            >
              {steps[activeIndex].description}
            </p>

            <div className="mt-10 flex items-center gap-2" role="progressbar" aria-valuenow={activeIndex + 1} aria-valuemin={1} aria-valuemax={steps.length}>
              {steps.map((step, i) => (
                <span
                  key={step.number}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === activeIndex ? "w-8 bg-maroon-light" : "w-3 bg-white/15"
                  }`}
                />
              ))}
            </div>
          </div>

          <div
            ref={imageRef}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-sm"
          >
            <div
              className="h-full w-full bg-cover bg-center transition-[background-image] duration-300"
              style={{
                backgroundImage: `linear-gradient(160deg, rgba(74,16,27,0.45), rgba(21,21,21,0.75)), url(${steps[activeIndex].image})`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Mobile / tablet vertical timeline */}
      <div className="px-6 py-28 sm:px-10 sm:py-32 lg:hidden">
        <p className="process-mobile-step mb-3 font-body text-fluid-xs uppercase tracking-wide3 text-maroon-light">
          From concept to completion
        </p>
        <h2 className="process-mobile-step mb-14 font-display text-fluid-3xl font-semibold uppercase leading-[0.95] tracking-tightest2 text-cream">
          Our process
        </h2>

        <ol className="flex flex-col gap-14">
          {steps.map((step, i) => (
            <li
              key={step.number}
              ref={(el) => (panelRefs.current[i] = el)}
              className="relative border-l border-white/10 pl-8"
            >
              <span className="absolute -left-[9px] top-0 flex h-4 w-4 items-center justify-center rounded-full bg-maroon-light" />
              <span className="font-display text-fluid-lg font-semibold text-maroon-light">
                {step.number}
              </span>
              <h3 className="mb-3 mt-2 font-display text-fluid-lg font-semibold uppercase tracking-tightest2 text-cream">
                {step.title}
              </h3>
              <p className="mb-5 font-body text-fluid-sm text-mist">{step.description}</p>
              <div className="aspect-video w-full overflow-hidden rounded-sm">
                <div
                  className="h-full w-full bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(160deg, rgba(74,16,27,0.45), rgba(21,21,21,0.75)), url(${step.image})`,
                  }}
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;

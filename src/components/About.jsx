import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { revealImage, revealUp } from "../animations/revealAnimations";
import { parallaxY } from "../animations/parallaxAnimations";
import { revealHeadingLines } from "../animations/textAnimations";
import { siteData } from "../data/siteData";

const About = ({ data = siteData.about }) => {
  const headingRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageInnerRef = useRef(null);

  const scopeRef = useScrollAnimation(({ scope }) => {
    revealHeadingLines(
      Array.from(headingRef.current.children),
      { trigger: scope, stagger: 0.08 }
    );
    revealImage(imageWrapRef.current, { trigger: imageWrapRef.current });
    parallaxY(imageInnerRef.current, { trigger: imageWrapRef.current, distance: 70 });
    revealUp(".about-copy", { trigger: scope, stagger: 0.15 });
    revealUp(".about-pillar", { trigger: ".about-pillars", stagger: 0.12, y: 24 });
  }, []);

  return (
    <section
      ref={scopeRef}
      id="about"
      className="relative bg-glow-dark px-6 py-28 sm:px-10 sm:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2
            ref={headingRef}
            className="font-display font-semibold uppercase leading-[0.94] tracking-tightest2 text-fluid-3xl text-cream"
          >
            {data.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>

          <p className="about-copy mt-8 max-w-lg font-body text-fluid-base text-mist">
            {data.body}
          </p>

          <Link
            to="/about"
            data-cursor-hover
            className="about-copy group mt-8 inline-flex items-center gap-2 font-body text-fluid-sm uppercase tracking-wide2 text-cream"
          >
            <span className="border-b border-maroon-light pb-1 transition-colors group-hover:text-maroon-light">
              More about NEXTECH
            </span>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        <div
          ref={imageWrapRef}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-sm sm:aspect-[5/4] lg:aspect-[4/5]"
        >
          <div
            ref={imageInnerRef}
            className="absolute inset-[-8%] bg-[linear-gradient(140deg,#2a0f16,#151515_60%)] bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(160deg, rgba(74,16,27,0.55), rgba(21,21,21,0.85)), url(${data.image})`,
            }}
            role="img"
            aria-label="NEXTECH engineering team reviewing MEP coordination drawings"
          />
        </div>
      </div>

      <div className="about-pillars mx-auto mt-20 grid max-w-[1600px] gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
        {data.pillars.map((pillar) => (
          <div key={pillar.number} className="about-pillar noise-border border-t pt-6">
            <span className="font-display text-fluid-sm text-maroon-light">
              {pillar.number}
            </span>
            <h3 className="mt-3 font-heading text-fluid-base font-semibold tracking-wide2 text-cream">
              {pillar.title}
            </h3>
            <p className="mt-3 font-body text-fluid-sm text-steel">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;

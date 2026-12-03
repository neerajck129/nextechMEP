import { useEffect } from "react";
import Services from "../components/Services";
import Process from "../components/Process";
import CTA from "../components/CTA";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { revealHeadingLines, revealFadeUp } from "../animations/textAnimations";
import { siteData } from "../data/siteData";

const ServicesPage = () => {
  useEffect(() => {
    document.title = `Services — ${siteData.companyName} ${siteData.companySubtitle}`;
  }, []);

  const scopeRef = useScrollAnimation(({ scope }) => {
    revealHeadingLines(Array.from(scope.querySelectorAll(".page-hero-line")), {
      trigger: scope,
      stagger: 0.08,
      delay: 0.1,
    });
    revealFadeUp(".page-hero-sub", { trigger: scope, delay: 0.3 });
  }, []);

  return (
    <>
      <header
        ref={scopeRef}
        className="relative flex min-h-[55vh] items-end bg-glow-dark px-6 pb-16 pt-32 sm:px-10 sm:pt-40 lg:px-14"
      >
        <div className="max-w-4xl">
          <h1 className="font-display font-semibold uppercase leading-[0.95] tracking-tightest2 text-fluid-4xl text-cream">
            <span className="line-mask"><span className="page-hero-line block">OUR</span></span>
            <span className="line-mask"><span className="page-hero-line block">SERVICES</span></span>
          </h1>
          <p className="page-hero-sub mt-8 max-w-xl font-body text-fluid-base text-mist">
            Six integrated MEP disciplines delivered by one coordinated
            engineering team, from feasibility through to commissioning.
          </p>
        </div>
      </header>

      <Services />
      <Process />
      <CTA
        heading={["DISCUSS YOUR", "SYSTEM REQUIREMENTS."]}
        buttonLabel="Talk to an engineer"
        buttonPath="/contact"
      />
    </>
  );
};

export default ServicesPage;

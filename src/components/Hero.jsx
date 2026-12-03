import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useMagnetic } from "../hooks/useMagnetic";
import { siteData } from "../data/siteData";

const Hero = ({ playIntro = true }) => {
  const bgRef = useRef(null);
  const linesRef = useRef([]);
  const ctaRef = useMagnetic(0.3);

  const scopeRef = useScrollAnimation(() => {
    const tl = gsap.timeline({ delay: 0.15 });

    tl.fromTo(
      bgRef.current,
      { scale: 1.25, opacity: 0.4 },
      { scale: 1, opacity: 1, duration: 2.2, ease: "power3.out" }
    )
      .fromTo(
        ".hero-kicker",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        0.4
      )
      .fromTo(
        linesRef.current,
        { yPercent: 115 },
        { yPercent: 0, duration: 1.1, stagger: 0.1, ease: "power4.out" },
        0.55
      )
      .fromTo(
        ".hero-sub",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
        "-=0.5"
      )
      .fromTo(
        ".hero-cta",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      )
      .fromTo(
        ".hero-scroll",
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      );

    // Subtle continuous background parallax on scroll
    gsap.to(bgRef.current, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: scopeRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, [playIntro]);

  return (
    <section
      ref={scopeRef}
      id="hero"
      className="relative flex h-[100svh] min-h-[560px] w-full items-end overflow-hidden bg-obsidian"
    >
      <div className="absolute inset-0">
        <div
          ref={bgRef}
          className="h-full w-full bg-[radial-gradient(circle_at_30%_20%,rgba(107,26,41,0.55),transparent_55%),linear-gradient(160deg,#1c0b10,#100609)]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/10" />
        {/* Engineering line-grid motif */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.14]"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
              <path d="M64 0H0V64" fill="none" stroke="#D8D5D2" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-2 mx-auto w-full max-w-[1600px] px-6 pb-16 sm:px-10 sm:pb-20 lg:px-14 lg:pb-24">
        <p className="hero-kicker mb-5 font-body text-fluid-xs uppercase tracking-wide3 text-mist/80">
          {siteData.companyName} — {siteData.companySubtitle}
        </p>

        <h1 className="font-display font-semibold uppercase leading-[0.92] tracking-tightest2 text-cream">
          {siteData.heroHeadingLines.map((line, i) => (
            <span key={line} className="line-mask">
              <span
                ref={(el) => (linesRef.current[i] = el)}
                className="block text-fluid-hero"
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-8 flex flex-col gap-8 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
          <p className="hero-sub max-w-md font-body text-fluid-base text-mist">
            {siteData.description}
          </p>

          <Link
            ref={ctaRef}
            to="/projects"
            data-cursor-hover
            className="hero-cta magnetic-btn group inline-flex w-fit items-center gap-3 rounded-full bg-maroon px-7 py-4 font-body text-fluid-sm uppercase tracking-wide2 text-cream transition-colors hover:bg-maroon-light"
          >
            View our work
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 left-1/2 z-2 -translate-x-1/2 flex-col items-center gap-2 text-mist/70 sm:flex hidden">
        <span className="font-body text-fluid-xs uppercase tracking-wide2">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;

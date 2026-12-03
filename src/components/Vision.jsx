import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { revealHeadingLines, revealFadeUp } from "../animations/textAnimations";
import { siteData } from "../data/siteData";

const Vision = ({ data = siteData.vision }) => {
  const scopeRef = useScrollAnimation(({ scope }) => {
    revealHeadingLines(Array.from(scope.querySelectorAll(".vision-line")), {
      trigger: scope,
      stagger: 0.06,
    });
    revealFadeUp(".vision-body", { trigger: scope, delay: 0.2 });
  }, []);

  const words = data.heading.split(" ");
  const mid = Math.ceil(words.length / 2);
  const lines = [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];

  return (
    <section
      ref={scopeRef}
      className="relative overflow-hidden bg-obsidian px-6 py-28 sm:px-10 sm:py-36 lg:px-14 lg:py-48"
    >
      <div className="pointer-events-none absolute -right-1/4 top-0 h-full w-1/2 bg-[radial-gradient(circle,rgba(107,26,41,0.3),transparent_60%)]" />
      <div className="relative mx-auto max-w-5xl">
        <h2 className="font-display font-semibold uppercase leading-[0.98] tracking-tightest2 text-fluid-3xl text-cream">
          {lines.map((line) => (
            <span key={line} className="line-mask">
              <span className="vision-line block">{line}</span>
            </span>
          ))}
        </h2>
        <p className="vision-body mt-10 max-w-2xl font-body text-fluid-base text-mist">
          {data.body}
        </p>
      </div>
    </section>
  );
};

export default Vision;

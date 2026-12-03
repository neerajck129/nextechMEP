import { useRef } from "react";
import gsap from "gsap";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { revealUp } from "../animations/revealAnimations";
import { stats as defaultStats } from "../data/statsData";

const Stats = ({ stats = defaultStats }) => {
  const valueRefs = useRef([]);

  const scopeRef = useScrollAnimation(({ scope }) => {
    revealUp(".stat-item", { trigger: scope, stagger: 0.1, y: 30 });

    stats.forEach((stat, i) => {
      const el = valueRefs.current[i];
      if (!el) return;
      const counter = { value: 0 };
      gsap.to(counter, {
        value: stat.value,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: { trigger: scope, start: "top 75%", once: true },
        onUpdate: () => {
          el.textContent = `${stat.prefix || ""}${Math.floor(counter.value)}${
            stat.suffix || ""
          }`;
        },
      });
    });
  }, [stats]);

  return (
    <section
      ref={scopeRef}
      className="relative bg-glow-obsidian px-6 py-24 sm:px-10 sm:py-28 lg:px-14"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-8">
        {stats.map((stat, i) => (
          <div key={stat.label} className="stat-item flex flex-col gap-2 border-t border-white/10 pt-6">
            <span
              ref={(el) => (valueRefs.current[i] = el)}
              className="font-display text-fluid-2xl font-semibold text-cream"
            >
              0{stat.suffix || ""}
            </span>
            <span className="font-body text-fluid-xs uppercase tracking-wide2 text-steel">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;

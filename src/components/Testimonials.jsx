import { Quote } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { revealUp } from "../animations/revealAnimations";
import { testimonials as defaultTestimonials } from "../data/testimonialsData";

const Testimonials = ({ testimonials = defaultTestimonials }) => {
  const scopeRef = useScrollAnimation(({ scope }) => {
    revealUp(".testimonial-card", { trigger: scope, stagger: 0.15, y: 40 });
  }, []);

  return (
    <section ref={scopeRef} className="relative bg-glow-dark px-6 py-28 sm:px-10 sm:py-32 lg:px-14">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="mb-14 font-display text-fluid-3xl font-semibold uppercase leading-[0.95] tracking-tightest2 text-cream lg:mb-20">
          What partners
          <br />
          say about us
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((t) => (
            <blockquote
              key={t.id}
              className="testimonial-card flex flex-col justify-between noise-border border rounded-sm bg-white/[0.02] p-8"
            >
              <Quote className="mb-6 text-maroon-light" size={28} aria-hidden="true" />
              <p className="mb-8 font-body text-fluid-base text-mist">{t.quote}</p>
              <footer className="mt-auto">
                <p className="font-heading text-fluid-sm font-semibold text-cream">{t.name}</p>
                <p className="font-body text-fluid-xs text-steel">{t.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

import { useState } from "react";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { revealUp } from "../animations/revealAnimations";
import { useMagnetic } from "../hooks/useMagnetic";
import { siteData } from "../data/siteData";

const initialForm = { name: "", email: "", phone: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | success
  const btnRef = useMagnetic(0.3);

  const scopeRef = useScrollAnimation(({ scope }) => {
    revealUp(".contact-info", { trigger: scope, stagger: 0.12 });
    revealUp(".contact-form-el", { trigger: scope, stagger: 0.08 });
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production this would POST to an API / CMS endpoint.
    setStatus("success");
    setForm(initialForm);
  };

  return (
    <section
      ref={scopeRef}
      id="contact"
      className="relative bg-charcoal px-6 py-28 sm:px-10 sm:py-32 lg:px-14 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div>
          <p className="contact-info mb-4 font-body text-fluid-xs uppercase tracking-wide3 text-maroon-light">
            Get in touch
          </p>
          <h2 className="contact-info mb-8 font-display text-fluid-3xl font-semibold uppercase leading-[0.95] tracking-tightest2 text-cream">
            Let's talk
            <br />
            systems.
          </h2>
          <p className="contact-info mb-10 max-w-md font-body text-fluid-base text-mist">
            Tell us about your project and our team will get back to you
            within one business day.
          </p>

          <ul className="flex flex-col gap-6">
            <li className="contact-info flex items-start gap-4">
              <Mail className="mt-1 shrink-0 text-maroon-light" size={20} aria-hidden="true" />
              <div>
                <p className="font-body text-fluid-xs uppercase tracking-wide2 text-steel">Email</p>
                <a href={`mailto:${siteData.email}`} className="font-body text-fluid-base text-cream hover:text-maroon-light">
                  {siteData.email}
                </a>
              </div>
            </li>
            <li className="contact-info flex items-start gap-4">
              <Phone className="mt-1 shrink-0 text-maroon-light" size={20} aria-hidden="true" />
              <div>
                <p className="font-body text-fluid-xs uppercase tracking-wide2 text-steel">Phone</p>
                <a href={`tel:${siteData.phone.replace(/\s/g, "")}`} className="font-body text-fluid-base text-cream hover:text-maroon-light">
                  {siteData.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="contact-info flex items-start gap-4">
              <MapPin className="mt-1 shrink-0 text-maroon-light" size={20} aria-hidden="true" />
              <div>
                <p className="font-body text-fluid-xs uppercase tracking-wide2 text-steel">Studio</p>
                <p className="font-body text-fluid-base text-cream">{siteData.address}</p>
                <p className="mt-1 font-body text-fluid-xs text-steel">{siteData.officeHours}</p>
              </div>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="contact-form-el flex flex-col gap-2">
              <label htmlFor="name" className="font-body text-fluid-xs uppercase tracking-wide2 text-steel">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                className="border-b border-white/20 bg-transparent py-3 font-body text-fluid-base text-cream outline-none transition-colors focus:border-maroon-light"
              />
            </div>
            <div className="contact-form-el flex flex-col gap-2">
              <label htmlFor="email" className="font-body text-fluid-xs uppercase tracking-wide2 text-steel">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                className="border-b border-white/20 bg-transparent py-3 font-body text-fluid-base text-cream outline-none transition-colors focus:border-maroon-light"
              />
            </div>
          </div>

          <div className="contact-form-el flex flex-col gap-2">
            <label htmlFor="phone" className="font-body text-fluid-xs uppercase tracking-wide2 text-steel">
              Phone (optional)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              autoComplete="tel"
              className="border-b border-white/20 bg-transparent py-3 font-body text-fluid-base text-cream outline-none transition-colors focus:border-maroon-light"
            />
          </div>

          <div className="contact-form-el flex flex-col gap-2">
            <label htmlFor="message" className="font-body text-fluid-xs uppercase tracking-wide2 text-steel">
              Project details
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={handleChange}
              className="resize-none border-b border-white/20 bg-transparent py-3 font-body text-fluid-base text-cream outline-none transition-colors focus:border-maroon-light"
            />
          </div>

          <button
            ref={btnRef}
            type="submit"
            data-cursor-hover
            className="magnetic-btn group mt-4 inline-flex w-fit items-center gap-3 rounded-full bg-maroon px-8 py-4 font-body text-fluid-sm uppercase tracking-wide2 text-cream transition-colors hover:bg-maroon-light"
          >
            Send message
            <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>

          <p role="status" aria-live="polite" className="font-body text-fluid-xs text-steel">
            {status === "success" &&
              "Thank you — your message has been received. We'll be in touch shortly."}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;

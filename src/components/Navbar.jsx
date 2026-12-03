import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { navigation } from "../data/navigationData";
import { siteData } from "../data/siteData";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const itemsRef = useRef([]);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useLayoutEffect(() => {
    // Establish the closed position purely via GSAP, synchronously before
    // first paint, so GSAP fully owns the transform from here on. Setting a
    // raw CSS `transform` string first (e.g. via a class or inline style)
    // gets baked into a pixel matrix when GSAP later reads it, which then
    // stacks with a subsequent yPercent tween instead of being replaced by it.
    gsap.set(menuRef.current, { yPercent: -100 });
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    if (menuOpen) {
      gsap.to(menuRef.current, {
        yPercent: 0,
        duration: 0.6,
        ease: "power4.inOut",
      });
      gsap.fromTo(
        itemsRef.current,
        { yPercent: 130, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.07,
          delay: 0.25,
          ease: "power4.out",
        }
      );
    } else {
      gsap.to(menuRef.current, {
        yPercent: -100,
        duration: 0.5,
        ease: "power3.inOut",
      });
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (path) => (e) => {
    if (path.startsWith("/#")) {
      e.preventDefault();
      setMenuOpen(false);
      const id = path.replace("/#", "");
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }, 400);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-70 transition-colors duration-500 ${
          scrolled || menuOpen
            ? "bg-obsidian/80 backdrop-blur-md noise-border border-b"
            : "bg-transparent"
        }`}
      >
        <nav
          className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 sm:px-10 lg:px-14"
          aria-label="Primary"
        >
          <Link
            to="/"
            className="font-display text-fluid-base font-semibold tracking-tightest2 text-cream"
            data-cursor-hover
          >
            {siteData.shortName}
            <span className="ml-2 hidden text-fluid-xs font-body font-normal tracking-wide2 text-steel sm:inline">
              {siteData.companySubtitle}
            </span>
          </Link>

          <ul className="hidden items-center gap-9 lg:flex">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.path}
                  onClick={handleNavClick(item.path)}
                  data-cursor-hover
                  className="group relative font-body text-fluid-xs uppercase tracking-wide2 text-mist transition-colors hover:text-cream"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-maroon-light transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            data-cursor-hover
            className="hidden items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-body text-fluid-xs uppercase tracking-wide2 text-cream transition-colors hover:border-maroon-light hover:bg-maroon/20 lg:inline-flex"
          >
            Start a project
            <ArrowUpRight size={14} />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="z-80 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-60 flex flex-col justify-between bg-obsidian px-6 pb-10 pt-28 lg:hidden"
        style={{ willChange: "transform" }}
      >
        <ul className="flex flex-col gap-1">
          {navigation.map((item, i) => (
            <li key={item.id} className="overflow-hidden border-b border-white/10 py-4">
              <Link
                ref={(el) => (itemsRef.current[i] = el)}
                to={item.path}
                onClick={handleNavClick(item.path)}
                className="block font-display text-fluid-xl tracking-tightest2 text-cream"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4">
          <a
            href={`mailto:${siteData.email}`}
            className="font-body text-fluid-sm text-mist"
          >
            {siteData.email}
          </a>
          <a
            href={`tel:${siteData.phone.replace(/\s/g, "")}`}
            className="font-body text-fluid-sm text-mist"
          >
            {siteData.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;

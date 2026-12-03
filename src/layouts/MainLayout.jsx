import { useEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";
import { pageEnter } from "../animations/pageTransitions";
import { getLenis } from "../hooks/useLenis";

gsap.registerPlugin(ScrollTrigger);

const MainLayout = () => {
  const location = useLocation();
  const navType = useNavigationType();
  const mainRef = useRef(null);

  // Scroll to top on route change (unless returning via back/forward to same scroll)
  useEffect(() => {
    const lenis = getLenis();
    if (navType !== "POP") {
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    }
    ScrollTrigger.refresh();
  }, [location.pathname, navType]);

  useEffect(() => {
    if (mainRef.current) pageEnter(mainRef.current);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen bg-charcoal">
      <div className="grain" aria-hidden="true" />
      <CustomCursor />
      <Navbar />
      <main ref={mainRef} id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;

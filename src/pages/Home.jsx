import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useReducedMotion from '../hooks/useReducedMotion';
import '../styles/landing.css';
import { ArrowDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { workflow } from '../data/workflow';
import useReveal from '../hooks/useReveal';
import useDocumentMeta from '../hooks/useDocumentMeta';
import Split from '../components/Split';
import Img from '../components/Img';
import Button from '../components/Button';
import HomeServices from '../components/HomeServices';
import ProjectCategories from '../components/ProjectCategories';
import WorkflowSlider from '../components/WorkflowSlider';
import CountUp from '../components/CountUp';
import CursorImage from '../components/CursorImage';

// Section order follows the reference: hero → statement → design services → our projects
// → 9-step workflow → vision quote. (Client-logo wall omitted: no client list supplied.)
export default function Home() {
  const root = useRef(null);
  useDocumentMeta(
    `${siteConfig.company} | Integrated MEP Engineering`,
    'Nextech MEP Solutions — integrated mechanical, electrical and plumbing engineering designed for performance, efficiency and lasting reliability.'
  );
  useReveal(root);
  const stat = siteConfig.stats.completedProjects;
  const reduced = useReducedMotion();

  // Subtle hero parallax (scrubbed, no pinning).
  useLayoutEffect(() => {
    if (reduced || !root.current) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to('.hero-bg img, .hero-bg .img-fallback', {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: '.hero-full', start: 'top top', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={root}>
      {/* Hero — full-bleed image, uppercase title, tagline, optional stat */}
      <section className="hero-full">
        <div className="hero-bg" data-mask>
          <Img src="/images/hero-building.jpeg" alt="Architectural building exterior (placeholder)" priority width={2000} height={1000} />
        </div>
        <div className="container hero-content">
          <Split as="h1" text="ENGINEERING SPACES. DESIGNED TO PERFORM." className="hero-h1" />
          <p className="hero-sub" data-fade data-delay="0.5">
            Integrated mechanical, electrical and plumbing solutions engineered for performance, efficiency and lasting reliability.
          </p>
          <div className="hero-bottom" data-fade data-delay="0.7">
            <a href="#statement" className="scroll-cue scroll-cue--light" aria-label="Scroll to next section">
              <ArrowDown size={18} aria-hidden="true" /> Scroll
            </a>
          </div>
        </div>
        {/* Red counter block fixed to the hero's bottom edge */}
        <div className="hero-counter" data-fade data-delay="0.9">
          <strong><CountUp value={stat.value} suffix={stat.suffix} /></strong>
          <span>{stat.label}</span>
        </div>
      </section>

      {/* Statement + about teaser */}
      <section className="section" id="statement">
        <div className="container statement-grid">
          <Split as="h2" text="Engineering the Systems Behind Exceptional Spaces." className="statement" />
          <div className="statement-side">
            <p className="eyebrow" data-fade>WHO WE ARE</p>
            <p className="lead" data-fade data-delay="0.1">
              Nextech MEP Solutions brings essential building systems together through thoughtful engineering, coordinated design and a commitment to reliable performance.
            </p>
            <div data-fade data-delay="0.2"><Button to="/about">Learn More</Button></div>
          </div>
        </div>
        <div className="container cursor-wrap">
          <CursorImage src="/images/company-vision.jpg" alt="Building facade detail (placeholder)" label="Nextech" />
        </div>
      </section>

      {/* What we offer */}
      <section className="section section-alt" id="services">
        <div className="container">
          <div className="head-center">
            <p className="eyebrow eyebrow--center" data-fade>WHAT WE OFFER</p>
            <Split as="h2" text="Design Services" className="h2 h2--center" />
          </div>
          <HomeServices />
        </div>
      </section>

      {/* Our projects */}
      <section className="section" id="our-projects">
        <div className="container">
          <div className="head-split">
            <Split as="h2" text="Our Projects" className="h2" />
            <div data-fade><Button to="/projects" variant="outline">View All Projects</Button></div>
          </div>
          <ProjectCategories />
        </div>
      </section>

      {/* 9-step workflow */}
      <section className="section section-alt" id="process">
        <div className="container">
          <p className="eyebrow" data-fade>OUR PROCESS</p>
          <Split as="h2" text="9 Step Nextech Workflow" className="h2 head-gap" />
        </div>
        <div className="container container--bleed" data-fade>
          <WorkflowSlider steps={workflow} />
        </div>
      </section>

      {/* Vision quote */}
      <section className="section vision">
        <div className="container">
          <span className="vision-mark" data-line />
          <Split as="p" text="To contribute to better built environments through thoughtful engineering, technical coordination and responsible design." className="vision-text" />
        </div>
      </section>
    </div>
  );
}

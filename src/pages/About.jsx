import { useRef } from 'react';
import { siteConfig } from '../data/siteConfig';
import { processSummary } from '../data/workflow';
import useReveal from '../hooks/useReveal';
import useDocumentMeta from '../hooks/useDocumentMeta';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import Split from '../components/Split';
import Img from '../components/Img';
import Services from '../components/Services';
import Workflow from '../components/Workflow';
import CTA from '../components/CTA';

export default function About() {
  const root = useRef(null);
  useDocumentMeta(
    `About | ${siteConfig.company}`,
    'Learn how Nextech MEP Solutions approaches coordinated mechanical, electrical and plumbing engineering.'
  );
  useReveal(root);

  return (
    <div ref={root}>
      <PageHero
        crumb="About"
        eyebrow="ABOUT NEXTECH"
        title="Building Performance Begins with Better Engineering."
        text="Thoughtful MEP design connects the essential systems that make buildings comfortable, efficient and functional."
        image="/images/about-hero.jpg"
        alt="Institutional building campus (placeholder)"
      />

      <section className="section">
        <div className="container overview-grid">
          <div className="intro-media" data-mask>
            <Img src="/images/about-overview.jpg" alt="Building services layout (placeholder)" width={1400} height={1100} />
          </div>
          <div>
            <p className="eyebrow" data-fade>COMPANY OVERVIEW</p>
            <Split as="h2" text="What MEP Engineering Involves" className="h2" />
            <div className="prose" data-stagger>
              <p>MEP stands for mechanical, electrical and plumbing — the building systems that provide air, power, water and safety to the people who use a space.</p>
              <p>Mechanical systems manage ventilation and cooling, electrical systems distribute power and lighting, and plumbing systems deliver water and remove waste. Each depends on the others, and on the architecture around them.</p>
              <p>When these systems are coordinated early, buildings are easier to construct, simpler to maintain and better able to perform as intended. That coordination is the focus of our work.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Mission and vision">
        <div className="container mv-grid">
          <div className="mv-block" data-fade>
            <span className="mv-line" data-line />
            <p className="eyebrow">MISSION</p>
            <p className="mv-text">To develop coordinated building-services solutions that support safety, functionality, efficiency and long-term performance.</p>
          </div>
          <div className="mv-block" data-fade data-delay="0.15">
            <span className="mv-line" data-line />
            <p className="eyebrow">VISION</p>
            <p className="mv-text">To contribute to better built environments through thoughtful engineering, technical coordination and responsible design.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="MEP CAPABILITIES" title="Integrated MEP Expertise" />
          <Services />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container wf-layout">
          <div className="wf-intro">
            <p className="eyebrow" data-fade>WORKING PROCESS</p>
            <Split as="h2" text="How the Pieces Fit Together" className="h2" />
            <p className="lead" data-fade>From project requirements to project-specific engineering, each stage builds on the last.</p>
          </div>
          <Workflow steps={processSummary} />
        </div>
      </section>

      <CTA title="Let's Engineer Your Next Project." primary={{ label: 'Get in Touch', to: '/contact' }} />
    </div>
  );
}

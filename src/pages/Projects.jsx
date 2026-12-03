import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';
import { categories, projects } from '../data/projects';
import { layoutFor } from '../utils/layout';
import useReveal from '../hooks/useReveal';
import useReducedMotion from '../hooks/useReducedMotion';
import useDocumentMeta from '../hooks/useDocumentMeta';
import PageHero from '../components/PageHero';
import ProjectFilter from '../components/ProjectFilter';
import ProjectCard from '../components/ProjectCard';
import ProjectLightbox from '../components/ProjectLightbox';
import Button from '../components/Button';
import CTA from '../components/CTA';

gsap.registerPlugin(ScrollTrigger);
const PAGE_SIZE = 9;

export default function Projects() {
  const root = useRef(null);
  const grid = useRef(null);
  const reduced = useReducedMotion();
  const [category, setCategory] = useState('All Projects');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [open, setOpen] = useState(null); // { index, trigger }

  useDocumentMeta(
    `Projects | ${siteConfig.company}`,
    'Explore a selection of building types and engineering applications from Nextech MEP Solutions.'
  );
  useReveal(root);

  const filtered = category === 'All Projects' ? projects : projects.filter((p) => p.category === category);
  const shown = filtered.slice(0, visible);

  const change = (c) => { setCategory(c); setVisible(PAGE_SIZE); };

  // Staggered entrance whenever the filtered set changes.
  useEffect(() => {
    if (reduced || !grid.current) return undefined;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.pcard');
      gsap.set(cards, { opacity: 0, y: 32 });
      ScrollTrigger.batch(cards, {
        start: 'top 92%', once: true,
        onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', overwrite: true }),
      });
    }, grid);
    return () => ctx.revert();
  }, [category, visible, reduced]);

  const onOpen = (project, trigger) => setOpen({ index: shown.findIndex((p) => p.id === project.id), trigger });
  const onClose = useCallback(() => setOpen(null), []);
  const onChange = useCallback((i) => setOpen((o) => o && { ...o, index: i }), []);

  return (
    <div ref={root}>
      <PageHero
        crumb="Projects"
        eyebrow="OUR PORTFOLIO"
        title="Spaces. Systems. Solutions."
        text="Explore a selection of building types and engineering applications."
        image="/images/projects-hero.jpg"
        alt="Collection of buildings (placeholder)"
      />

      <section className="section" aria-label="Project gallery">
        <div className="container">
          <ProjectFilter categories={categories} active={category} onChange={change} />
          <p className="sr-only" aria-live="polite">{filtered.length} projects shown</p>
          {filtered.length === 0 ? (
            <p className="empty">No projects in this category yet.</p>
          ) : (
            <div className="collage" ref={grid}>
              {shown.map((p, i) => (
                <ProjectCard key={p.id} project={p} layout={layoutFor(i, shown.length)} onOpen={onOpen} />
              ))}
            </div>
          )}
          {filtered.length > visible && (
            <div className="section-cta">
              <Button variant="outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>Load More</Button>
            </div>
          )}
        </div>
      </section>

      <CTA
        title="Planning a New Development?"
        text="Get in touch to discuss the MEP requirements of your project."
        primary={{ label: 'Discuss Your Project', to: '/contact' }}
      />

      {open && open.index >= 0 && (
        <ProjectLightbox items={shown} index={open.index} onClose={onClose} onChange={onChange} returnFocusTo={open.trigger} />
      )}
    </div>
  );
}

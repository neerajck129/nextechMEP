import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useReducedMotion from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

// Scroll-driven timeline: no pinning, normal scrolling is never intercepted.
// The step crossing the middle of the viewport becomes active (red).
export default function Workflow({ steps }) {
  const list = useRef(null);
  const line = useRef(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced || !list.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.wf-step').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el, start: 'top 55%', end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
      gsap.fromTo(line.current, { scaleY: 0 }, {
        scaleY: 1, ease: 'none', transformOrigin: 'top center',
        scrollTrigger: { trigger: list.current, start: 'top 55%', end: 'bottom 55%', scrub: true },
      });
    }, list);
    return () => ctx.revert();
  }, [reduced, steps]);

  return (
    <ol className="wf" ref={list}>
      <span className="wf-track" aria-hidden="true"><span className="wf-line" ref={line} style={reduced ? { transform: 'scaleY(1)' } : undefined} /></span>
      {steps.map((s, i) => (
        <li
          key={s.id}
          className={`wf-step ${i === active ? 'is-active' : ''}`}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          tabIndex={0}
        >
          <span className="wf-num">{String(s.id).padStart(2, '0')}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

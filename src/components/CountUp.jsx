import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useReducedMotion from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

// Counts from 0 to `value` when scrolled into view.
export default function CountUp({ value, suffix = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? value : 0);

  useEffect(() => {
    if (reduced) { setN(value); return undefined; }
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: value, duration: 2.2, ease: 'power2.out', paused: true,
      onUpdate: () => setN(Math.round(obj.v)),
    });
    const st = ScrollTrigger.create({ trigger: ref.current, start: 'top 95%', once: true, onEnter: () => tween.play() });
    return () => { st.kill(); tween.kill(); };
  }, [value, reduced]);

  return <span ref={ref}>{n}{suffix}</span>;
}

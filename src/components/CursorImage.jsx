import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Img from './Img';
import useReducedMotion from '../hooks/useReducedMotion';

// Image panel with a custom cursor: a red circle that trails the pointer, plus a slight
// counter-movement of the image. Fine-pointer devices only; touch and reduced motion get a plain image.
export default function CursorImage({ src, alt, label = 'Nextech' }) {
  const box = useRef(null);
  const dot = useRef(null);
  const img = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (reduced || !el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    el.classList.add('has-cursor');
    const ctx = gsap.context(() => {
      gsap.set(dot.current, { xPercent: -50, yPercent: -50, scale: 0 });
      const dx = gsap.quickTo(dot.current, 'x', { duration: 0.45, ease: 'power3.out' });
      const dy = gsap.quickTo(dot.current, 'y', { duration: 0.45, ease: 'power3.out' });
      const ix = gsap.quickTo(img.current, 'x', { duration: 0.9, ease: 'power3.out' });
      const iy = gsap.quickTo(img.current, 'y', { duration: 0.9, ease: 'power3.out' });
      gsap.set(img.current, { scale: 1.08 });

      const move = (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        dx(x); dy(y);
        ix(-(x / r.width - 0.5) * 36); iy(-(y / r.height - 0.5) * 24);
      };
      const enter = (e) => {
        const r = el.getBoundingClientRect();
        gsap.set(dot.current, { x: e.clientX - r.left, y: e.clientY - r.top });
        gsap.to(dot.current, { scale: 1, duration: 0.5, ease: 'back.out(1.6)' });
      };
      const leave = () => {
        gsap.to(dot.current, { scale: 0, duration: 0.35, ease: 'power3.in' });
        ix(0); iy(0);
      };
      el.addEventListener('mousemove', move);
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
      return () => {
        el.removeEventListener('mousemove', move);
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mouseleave', leave);
      };
    }, box);
    return () => { ctx.revert(); el.classList.remove('has-cursor'); };
  }, [reduced]);

  return (
    <div className="cursor-image" ref={box} data-mask>
      <div className="cursor-image-inner" ref={img}>
        <Img src={src} alt={alt} width={2000} height={900} />
      </div>
      <span className="cursor-dot" ref={dot} aria-hidden="true">{label}</span>
    </div>
  );
}

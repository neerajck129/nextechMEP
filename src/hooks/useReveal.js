import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useReducedMotion from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered reveals for a page/section scope.
 *  [data-split]   heading made of <Split/> words  -> masked word rise
 *  [data-fade]    fade + rise (data-delay optional)
 *  [data-stagger] children rise in sequence
 *  [data-mask]    image wrapper -> clip-path wipe + inner scale
 *  [data-line]    accent line draws in (scaleX)
 * Content stays visible when reduced motion is on.
 */
export default function useReveal(scope, deps = []) {
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    if (reduced || !scope.current) return undefined;
    const ctx = gsap.context(() => {
      const st = (el, start = 'top 90%') => ({ trigger: el, start, once: true });
      gsap.utils.toArray('[data-split]').forEach((el) => {
        gsap.from(el.querySelectorAll('[data-word]'), {
          yPercent: 115, duration: 0.95, ease: 'power4.out', stagger: 0.07,
          delay: parseFloat(el.dataset.delay || 0), scrollTrigger: st(el, 'top 92%'),
        });
      });
      gsap.utils.toArray('[data-fade]').forEach((el) => {
        gsap.from(el, {
          y: 30, opacity: 0, duration: 0.9, ease: 'power3.out',
          delay: parseFloat(el.dataset.delay || 0), scrollTrigger: st(el),
        });
      });
      gsap.utils.toArray('[data-stagger]').forEach((el) => {
        gsap.from(el.children, {
          y: 36, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09,
          scrollTrigger: st(el, 'top 88%'),
        });
      });
      gsap.utils.toArray('[data-mask]').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, {
          clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power4.inOut',
          delay: parseFloat(el.dataset.delay || 0), scrollTrigger: st(el, 'top 90%'),
        });
        const inner = el.querySelector('img, .img-fallback');
        if (inner) gsap.from(inner, {
          scale: 1.18, duration: 1.7, ease: 'power3.out',
          delay: parseFloat(el.dataset.delay || 0), scrollTrigger: st(el, 'top 90%'),
        });
      });
      gsap.utils.toArray('[data-line]').forEach((el) => {
        gsap.from(el, { scaleX: 0, transformOrigin: 'left center', duration: 1, ease: 'power3.out', scrollTrigger: st(el) });
      });
    }, scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);
}

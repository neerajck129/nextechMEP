import { ScrollTrigger } from 'gsap/ScrollTrigger';

let t;
// Debounced refresh — call after images load or layout changes.
export function requestRefresh() {
  clearTimeout(t);
  t = setTimeout(() => ScrollTrigger.refresh(), 150);
}

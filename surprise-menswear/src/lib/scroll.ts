import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;

export function initSmoothScroll() {
  if (prefersReducedMotion() || lenis) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function scrollToTarget(target: string | number) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : null;
  if (typeof target === 'string' && !el) return;
  const offset = typeof target === 'string' && target !== '#home' ? -64 : 0;
  if (lenis) {
    lenis.scrollTo(el ?? (target as number), { offset, duration: 1.4 });
  } else {
    const top = el ? el.getBoundingClientRect().top + window.scrollY + offset : (target as number);
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
  if (el) {
    // Move keyboard focus to the section for screen-reader / keyboard users.
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
}

export const lockScroll = (locked: boolean) => {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = locked ? 'hidden' : '';
};

export { gsap, ScrollTrigger };

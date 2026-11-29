import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/scroll';

const TEXT = 'Clothes that work as hard as you do. Cut clean, worn easy, chosen with intent — for the office, the weekend and every celebration in between.';
const MARQUEE = ['New Season', "The Men's Edit", 'H Block · Sri Ganganagar', 'Casual', 'Shirts', 'Ethnic', 'Essentials'];

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-word]', { opacity: 0.14 }, {
        opacity: 1, stagger: 0.05, ease: 'none',
        scrollTrigger: { trigger: '[data-words]', start: 'top 80%', end: 'bottom 45%', scrub: true },
      });
      gsap.to('[data-marquee]', { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="manifesto" ref={ref} aria-label="Our approach" className="relative overflow-hidden bg-ink py-24 md:py-40">
      <div className="border-y border-white/[0.07] py-5" aria-hidden>
        <div data-marquee className="flex w-max gap-10 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-2xl font-bold uppercase text-ivory/80 [font-stretch:120%] md:text-4xl">
              {m}<span className="text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-[1440px] px-4 sm:px-8 md:mt-32">
        <p className="label mb-8 text-gold">( Manifesto )</p>
        <p data-words className="max-w-5xl font-display text-[8.5vw] font-bold leading-[1.05] tracking-[-0.01em] sm:text-5xl md:text-6xl lg:text-7xl">
          {TEXT.split(' ').map((w, i) => (
            <span key={i} data-word className="inline-block pr-[0.25em]">{w}</span>
          ))}
        </p>
      </div>
    </section>
  );
}

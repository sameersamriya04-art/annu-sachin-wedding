import { useEffect, useRef } from 'react';
import GarmentArt, { type GarmentKind } from '../art/GarmentArt';
import { gsap, prefersReducedMotion } from '../lib/scroll';
import Media from './Media';

const ACTS: { n: string; title: string; text: string; slot: string; art: { kind: GarmentKind; color: string } }[] = [
  { n: '01', title: 'The Fit', text: 'Everything starts with how it sits on the shoulder. Try it on, take your time, find the cut that feels like yours.', slot: 'act-1', art: { kind: 'overshirt', color: '#1c1c1c' } },
  { n: '02', title: 'The Fabric', text: 'Cotton for the heat, softer layers for winter evenings, festive fabrics for the big days. Feel the difference in hand.', slot: 'act-2', art: { kind: 'shirt', color: '#e8e2d6' } },
  { n: '03', title: 'The Finish', text: 'A belt, a collar, a clean fold. The small details are what make an outfit look considered.', slot: 'act-3', art: { kind: 'kurta', color: '#efe6d2' } },
];

/** Pin-and-scroll storytelling: the frame stays put while three acts play through. */
export default function Story() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=260%', scrub: 0.8, pin: '[data-pin]' },
      });
      const imgs = gsap.utils.toArray<HTMLElement>('[data-act-img]');
      const texts = gsap.utils.toArray<HTMLElement>('[data-act-text]');
      gsap.set(imgs.slice(1), { clipPath: 'inset(100% 0 0 0)' });
      gsap.set(texts.slice(1), { opacity: 0, y: 60 });
      for (let i = 1; i < ACTS.length; i++) {
        tl.to(texts[i - 1], { opacity: 0, y: -60, duration: 0.5 }, i)
          .to(imgs[i], { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power2.inOut' }, i)
          .fromTo(imgs[i].querySelector('[data-zoom]'), { scale: 1.3 }, { scale: 1, duration: 1, ease: 'power2.out' }, i)
          .to(texts[i], { opacity: 1, y: 0, duration: 0.5 }, i + 0.45)
          .to('[data-progress]', { scaleY: (i + 1) / ACTS.length, duration: 1 }, i);
      }
      tl.to({}, { duration: 0.6 });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} aria-labelledby="story-title" className="relative bg-coal">
      <div data-pin className="mx-auto grid min-h-[100svh] max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-24 sm:px-8 md:grid-cols-2 md:py-0">
        <div className="relative order-2 md:order-1">
          <p className="label mb-6 text-gold">( How to choose )</p>
          <h2 id="story-title" className="sr-only">The edit in three acts</h2>
          <div className="relative md:min-h-[340px]">
            {ACTS.map((a, i) => (
              <div key={a.n} data-act-text className={`mb-14 md:absolute md:inset-0 md:mb-0 ${i ? '' : ''}`}>
                <span className="font-display text-7xl font-extrabold text-outline-gold md:text-9xl">{a.n}</span>
                <h3 className="mt-2 font-display text-4xl font-extrabold uppercase [font-stretch:112%] md:text-6xl">{a.title}</h3>
                <p className="mt-5 max-w-md text-ivory/70">{a.text}</p>
                <div className="mt-6 md:hidden">
                  <Media slot={a.slot} alt={`${a.title} — menswear detail`} className="aspect-[4/5] w-full" fallback={<GarmentArt {...a.art} backdrop="dark" fit="slice" />} />
                </div>
              </div>
            ))}
          </div>
          <div className="absolute -left-4 top-0 hidden h-full w-px bg-white/10 md:block" aria-hidden>
            <div data-progress className="h-full w-full origin-top scale-y-[0.333] bg-gold" />
          </div>
        </div>
        <div className="relative order-1 hidden aspect-[4/5] max-h-[78svh] w-full justify-self-end overflow-hidden md:order-2 md:block md:w-[85%]">
          {ACTS.map((a, i) => (
            <div key={a.n} data-act-img className="absolute inset-0" style={{ zIndex: i }}>
              <div data-zoom className="h-full w-full">
                <Media slot={a.slot} alt={`${a.title} — menswear detail`} width={1100} className="h-full w-full" fallback={<GarmentArt {...a.art} backdrop="dark" fit="slice" />} />
              </div>
            </div>
          ))}
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}

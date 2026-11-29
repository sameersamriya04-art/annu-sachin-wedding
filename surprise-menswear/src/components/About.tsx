import { useEffect, useRef } from 'react';
import GarmentArt from '../art/GarmentArt';
import { gsap, prefersReducedMotion } from '../lib/scroll';
import Media from './Media';
import { MaskHeading, Reveal } from './Reveal';

/**
 * Brand story. Copy below is deliberately general: no founding year, history,
 * partnerships or customer claims have been confirmed. Replace the paragraphs marked
 * OWNER TO CONFIRM with the owner's own words.
 */
export default function About() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-about-img]', { yPercent: -10 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('[data-about-frame]', { clipPath: 'inset(12% 12% 12% 12%)', rotateX: 8 }, { clipPath: 'inset(0% 0% 0% 0%)', rotateX: 0, ease: 'none', scrollTrigger: { trigger: '[data-about-frame]', start: 'top 90%', end: 'center 55%', scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className="relative overflow-hidden bg-coal py-24 md:py-40">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <p className="label mb-8 text-gold">( About the store )</p>
        <MaskHeading
          as="h2"
          lines={['Style is not just', 'what you wear.', <span key="g" className="text-gold">It's how you show up.</span>]}
          className="font-display text-[9vw] font-extrabold uppercase leading-[0.95] [font-stretch:108%] md:text-7xl lg:text-8xl"
        />
        <span id="about-title" className="sr-only">About Surprise The Mens Wear</span>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
          <div data-about-frame className="relative aspect-[4/5] overflow-hidden md:col-span-6 md:aspect-[5/6] [perspective:1000px]">
            <div data-about-img className="absolute inset-[-12%_0]">
              <Media slot="about" alt="Menswear styling detail" width={1100} className="h-full w-full" fallback={<GarmentArt kind="nehru" color="#151a24" backdrop="stone" fit="slice" />} />
            </div>
          </div>
          <Reveal className="flex flex-col justify-end md:col-span-5 md:col-start-8">
            <p data-stagger className="text-xl leading-relaxed text-ivory/90 md:text-2xl">
              Surprise The Mens Wear is a men's clothing store on Main Road in H Block, Sri Ganganagar — a local place to find everyday wear and occasion outfits, and to try things on before you buy.
            </p>
            <p data-stagger className="mt-6 leading-relaxed text-mute">
              From easy tees and casual shirts to ethnic wear for weddings and festivals, the idea is simple: walk in, find your fit, and leave looking ready for whatever is next.
            </p>
            <div data-stagger className="mt-8 border border-dashed border-gold/40 p-5 text-sm text-mute">
              <p className="label mb-2 text-[10px] text-gold">Owner to confirm</p>
              Space for the store's own story — how it started, what it is known for, and the brands or ranges it carries. Nothing here has been invented.
            </div>
            <dl data-stagger className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
              <div><dt className="label text-[10px] text-mute">Location</dt><dd className="mt-2 font-display text-lg font-bold uppercase">H Block, Sri Ganganagar</dd></div>
              <div><dt className="label text-[10px] text-mute">Focus</dt><dd className="mt-2 font-display text-lg font-bold uppercase">Men's ready-made clothing</dd></div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

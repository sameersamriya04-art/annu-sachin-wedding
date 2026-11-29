import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import GarmentArt from '../art/GarmentArt';
import { LOOKS } from '../data/catalog';
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/scroll';
import { useStore } from '../store/Store';
import Media from './Media';

/** New Arrivals — horizontal scrolling lookbook (pinned on desktop, swipe on mobile). */
export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const { setFilter } = useStore();

  useEffect(() => {
    if (!ref.current || !track.current || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const distance = () => track.current!.scrollWidth - window.innerWidth + 64;
      const tween = gsap.to(track.current, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, scrub: 0.6, pin: true, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>('[data-look]').forEach((card) => {
        gsap.fromTo(card, { rotateY: -14, z: -120 }, {
          rotateY: 8, z: 0, ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        });
        gsap.fromTo(card.querySelector('[data-par]'), { xPercent: -12 }, {
          xPercent: 12, ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="new-arrivals" ref={ref} aria-labelledby="na-title" className="relative overflow-hidden bg-ink py-20 md:flex md:h-[100svh] md:items-center md:py-0">
      <div ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [perspective:1400px] [scrollbar-width:none] sm:px-8 md:snap-none md:gap-8 md:overflow-visible md:pb-0">
        <div className="flex w-[78vw] shrink-0 snap-start flex-col justify-center pr-6 sm:w-[46vw] md:w-[34vw]">
          <p className="label mb-5 text-gold">( New Arrivals )</p>
          <h2 id="na-title" className="font-display text-5xl font-extrabold uppercase leading-[0.9] [font-stretch:112%] md:text-7xl">
            The new <span className="text-shine">edit</span>
          </h2>
          <p className="mt-6 max-w-xs text-sm text-mute">A lookbook of styling ideas. Looks are illustrative — ask the store what is in this season.</p>
          <button onClick={() => { setFilter('new'); scrollToTarget('#shop'); }} className="btn-ghost mt-8 w-fit">
            Shop new arrivals <ArrowRight size={16} />
          </button>
          <p className="label mt-10 hidden text-[10px] text-mute md:block">Keep scrolling →</p>
        </div>
        {LOOKS.map((l, i) => (
          <figure key={l.slot} data-look className="relative aspect-[3/4] w-[72vw] shrink-0 snap-center overflow-hidden bg-coal sm:w-[44vw] md:h-[72svh] md:w-auto">
            <div data-par className="absolute inset-[-8%]">
              <Media slot={l.slot} alt={`${l.title} — menswear look`} width={900} className="h-full w-full" fallback={<GarmentArt {...l.art} backdrop="stone" fit="slice" />} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <span className="label text-gold">Look {String(i + 1).padStart(2, '0')}</span>
              <p className="mt-2 font-display text-2xl font-extrabold uppercase [font-stretch:112%] sm:text-3xl">{l.title}</p>
              <p className="mt-1 text-sm text-ivory/70">{l.note}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

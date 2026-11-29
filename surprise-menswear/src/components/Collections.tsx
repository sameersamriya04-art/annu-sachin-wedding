import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import GarmentArt from '../art/GarmentArt';
import { CATEGORIES } from '../data/catalog';
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/scroll';
import { useStore } from '../store/Store';
import Media from './Media';
import { MaskHeading } from './Reveal';
import { useTilt } from './useTilt';

// Editorial, asymmetric layout — spans per card on large screens.
const LAYOUT = [
  'lg:col-span-7 lg:row-span-2 aspect-[4/5] lg:aspect-auto',
  'lg:col-span-5 aspect-[4/5] lg:aspect-[5/4]',
  'lg:col-span-5 aspect-[4/5] lg:aspect-[5/4]',
  'lg:col-span-4 aspect-[4/5]',
  'lg:col-span-4 aspect-[4/5] lg:mt-24',
  'lg:col-span-4 aspect-[4/5]',
];

function Card({ c, i }: { c: (typeof CATEGORIES)[number]; i: number }) {
  const { setFilter } = useStore();
  const tilt = useTilt<HTMLElement>(5);
  const view = () => { setFilter(c.id); scrollToTarget('#shop'); };
  return (
    <article ref={tilt} data-card className={`group relative overflow-hidden bg-coal [transform-style:preserve-3d] ${LAYOUT[i]}`}>
      <div data-clip className="absolute inset-0">
        <Media
          slot={`col-${c.id}`}
          alt={`${c.title} — editorial menswear photograph`}
          width={1000}
          sizes="(min-width:1024px) 50vw, 100vw"
          className="h-full w-full"
          imgClassName="transition-transform duration-[1400ms] ease-lux group-hover:scale-110"
          fallback={<GarmentArt {...c.art} backdrop="stone" fit="slice" className="transition-transform duration-[1400ms] ease-lux group-hover:scale-110" />}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:p-8">
        <span className="label text-gold">{c.kicker} / Collection</span>
        <h3 className="font-display text-3xl font-extrabold uppercase leading-none [font-stretch:112%] sm:text-4xl">{c.title}</h3>
        <p className="max-w-sm text-sm text-ivory/75">{c.description}</p>
        <button onClick={view} className="label mt-2 inline-flex w-fit items-center gap-2 border-b border-gold/60 pb-1 text-ivory transition-colors hover:text-gold">
          View Collection <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}

export default function Collections() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-card]').forEach((card, i) => {
        gsap.fromTo(card.querySelector('[data-clip]'), { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.15 }, {
          clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.4, ease: 'expo.inOut', delay: (i % 3) * 0.12,
          scrollTrigger: { trigger: card, start: 'top 88%' },
        });
        gsap.fromTo(card.querySelectorAll('h3, p, button, span.label'), { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: 'power3.out', delay: 0.4 + (i % 3) * 0.12,
          scrollTrigger: { trigger: card, start: 'top 88%' },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="collections" ref={ref} aria-labelledby="collections-title" className="bg-ink pb-24 md:pb-40">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="label mb-5 text-gold">( The Collections )</p>
            <MaskHeading
              lines={['Six ways', 'to wear it well']}
              className="font-display text-5xl font-extrabold uppercase leading-[0.92] [font-stretch:112%] md:text-7xl"
            />
          </div>
          <p className="max-w-sm text-sm text-mute">
            Proposed demo categories, based on public listings for the store. Final categories will be confirmed with the owner.
          </p>
        </div>
        <h2 id="collections-title" className="sr-only">Collections</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[minmax(280px,auto)] lg:gap-6">
          {CATEGORIES.map((c, i) => <Card key={c.id} c={c} i={i} />)}
        </div>
      </div>
    </section>
  );
}

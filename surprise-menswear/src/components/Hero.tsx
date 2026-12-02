import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { photoFor } from '../lib/media';
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/scroll';

function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [scene3d, setScene3d] = useState(false);
  const [photoOk, setPhotoOk] = useState(false);
  const photo = photoFor('hero', 1600);

  // Lazy-start the 3D scene after first paint.
  useEffect(() => {
    if (!canvas.current || !webglOK()) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    const start = () =>
      import('./HeroScene').then(({ mountHeroScene }) => {
        if (cancelled || !canvas.current) return;
        cleanup = mountHeroScene(canvas.current, { mobile });
        setScene3d(true);
      });
    const id = window.setTimeout(start, 120);
    return () => { cancelled = true; clearTimeout(id); cleanup?.(); };
  }, []);

  // Entrance + scroll depth
  useEffect(() => {
    if (!ready || !root.current) return;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) { gsap.set('[data-hero-in], [data-hero-photo]', { opacity: 1, y: 0 }); return; }
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo('[data-hero-line] > span', { yPercent: 115, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.1 })
        .fromTo('[data-hero-in]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 }, '-=1.1')
        .fromTo('[data-hero-photo]', { scale: 1.18, opacity: 0 }, { scale: 1.04, opacity: 1, duration: 2.2, ease: 'power3.out' }, 0);

      gsap.to('[data-hero-photo]', { yPercent: 14, scale: 1.12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('[data-hero-copy]', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 20%', scrub: true } });
      gsap.to('[data-hero-light]', { opacity: 0.9, xPercent: 18, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="home" ref={root} aria-label="Introduction" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink">
      {/* Layer 1 — studio backdrop (always visible, so the hero is never blank) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_70%_35%,#2c2924_0%,#141414_55%,#0b0b0b_100%)]" />

      {/* Layer 2 — cinematic model photograph */}
      {photo && (
        <div data-hero-photo className="absolute inset-y-0 right-0 w-full md:w-[62%]" style={{ opacity: 0 }}>
          <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes="(min-width: 768px) 62vw, 100vw"
            alt="Man in a black outfit under dramatic studio lighting"
            // @ts-expect-error valid attribute
            fetchpriority="high"
            referrerPolicy="no-referrer"
            onLoad={() => setPhotoOk(true)}
            onError={() => setPhotoOk(false)}
            className={`h-full w-full object-cover object-[50%_25%] grayscale-[35%] contrast-[1.08] transition-opacity duration-1000 ${photoOk ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        </div>
      )}

      {/* Layer 3 — animated light sweep */}
      <div data-hero-light aria-hidden className="pointer-events-none absolute -left-1/4 top-0 h-full w-3/4 bg-[radial-gradient(ellipse_at_center,rgba(198,164,106,0.16),transparent_60%)] opacity-50 mix-blend-screen" />

      {/* Layer 4 — real-time 3D sculpture */}
      <canvas ref={canvas} aria-hidden className={`absolute inset-0 h-full w-full transition-opacity duration-[1500ms] ${scene3d ? 'opacity-100' : 'opacity-0'}`} />

      <div className="grain" aria-hidden />

      {/* Copy */}
      <div data-hero-copy className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-4 pb-24 sm:px-8 md:justify-center md:pb-0">
        <p data-hero-in className="label mb-6 flex items-center gap-3 text-gold">
          <span className="h-px w-10 bg-gold" /> The Men's Edit · Sri Ganganagar
        </p>
        <h1 className="font-display text-[13.5vw] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] [font-stretch:112%] sm:text-[11vw] md:text-[8.6vw] xl:text-[136px]">
          <span data-hero-line className="block overflow-hidden pb-[0.04em]"><span className="block">Dress</span></span>
          <span data-hero-line className="block overflow-hidden pb-[0.04em]"><span className="block text-outline">Beyond</span></span>
          <span data-hero-line className="block overflow-hidden pb-[0.04em]"><span className="block">Ordinary<span className="text-gold">.</span></span></span>
        </h1>
        <p data-hero-in className="mt-6 max-w-md text-base text-ivory/75 sm:text-lg">
          Discover your style. Define your presence.
        </p>
        <div data-hero-in className="mt-8 flex flex-col gap-3 xs:flex-row">
          <button className="btn-gold" onClick={() => scrollToTarget('#collections')}>
            Explore Collection <ArrowRight size={16} />
          </button>
          <button className="btn-ghost" onClick={() => scrollToTarget('#contact')}>
            <MapPin size={16} /> Visit Our Store
          </button>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1440px] items-end justify-between px-4 pb-6 sm:px-8">
        <span data-hero-in className="label text-[10px] text-mute">Concept website demo</span>
        <button data-hero-in onClick={() => scrollToTarget('#manifesto')} className="label hidden items-center gap-2 text-[10px] text-mute hover:text-ivory sm:flex" aria-label="Scroll to next section">
          Scroll <ArrowDown size={14} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}

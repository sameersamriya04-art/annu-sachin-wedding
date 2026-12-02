import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { mapsDirections, mapsEmbed, SITE, telLink, waLink } from '../config/site';
import { MaskHeading, Reveal } from './Reveal';

export default function Visit() {
  const mapBox = useRef<HTMLDivElement>(null);
  const [loadMap, setLoadMap] = useState(false);

  // Only load the Google Maps iframe when it scrolls near the viewport.
  useEffect(() => {
    if (!mapBox.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLoadMap(true); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(mapBox.current);
    return () => io.disconnect();
  }, []);

  const demo = !SITE.phone.confirmed;

  return (
    <section id="contact" aria-labelledby="visit-title" className="relative bg-ink py-24 md:py-40">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <p className="label mb-6 text-gold">( Visit the store )</p>
        <MaskHeading lines={['Come in.', 'Try it on.']} className="font-display text-6xl font-extrabold uppercase leading-[0.9] [font-stretch:112%] md:text-8xl" />
        <h2 id="visit-title" className="sr-only">Visit Surprise The Mens Wear</h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div data-stagger className="border border-white/10 bg-coal p-6 sm:p-10">
              <p className="font-display text-2xl font-extrabold uppercase tracking-wide [font-stretch:112%]">{SITE.businessName}</p>
              <address className="mt-6 flex gap-3 not-italic text-ivory/80">
                <MapPin className="mt-1 shrink-0 text-gold" size={18} />
                <span>{SITE.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</span>
              </address>
              <p className="mt-5 flex items-center gap-3 text-ivory/80">
                <Phone className="shrink-0 text-gold" size={18} />
                <a href={telLink} className="link-underline">{SITE.phone.display}</a>
                {demo && <span className="tag border border-gold/40 text-gold">Demo contact</span>}
              </p>
              <p className="mt-6 text-sm text-mute">
                {SITE.hours ?? 'Opening hours to be confirmed — please call or WhatsApp before visiting.'}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="btn-gold justify-center"><Navigation size={16} /> Get Directions</a>
                <a href={telLink} className="btn-ghost justify-center"><Phone size={16} /> Call the Store</a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost justify-center sm:col-span-2"><MessageCircle size={16} /> WhatsApp Enquiry</a>
              </div>
              {demo && (
                <p className="mt-6 text-xs leading-relaxed text-mute">
                  The phone and WhatsApp number shown is a provisional demo contact taken from a public listing. It will be replaced once the owner confirms the correct number.
                </p>
              )}
            </div>
          </Reveal>

          <div ref={mapBox} className="relative min-h-[380px] overflow-hidden border border-white/10 bg-coal lg:col-span-7">
            {/* Backdrop shown until (or if) Google Maps loads, so the box is never empty */}
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]">
              <div className="absolute left-[10%] top-[58%] h-px w-[80%] -rotate-6 bg-white/15" />
              <div className="absolute left-[46%] top-0 h-full w-px rotate-12 bg-white/10" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full text-center">
                <MapPin size={40} className="mx-auto fill-gold/20 text-gold" />
                <p className="mt-3 font-display text-sm font-bold uppercase tracking-widest">H Block · Sri Ganganagar</p>
              </div>
            </div>
            {loadMap ? (
              <iframe
                title={`Map showing ${SITE.businessNameTitle}, H Block, Sri Ganganagar`}
                src={mapsEmbed}
                className="absolute inset-0 h-full w-full grayscale invert-[0.92] contrast-[0.9]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : null}
            <a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="btn-small absolute bottom-4 left-4 bg-ink/90 backdrop-blur hover:bg-ink">
              <MapPin size={14} /> Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

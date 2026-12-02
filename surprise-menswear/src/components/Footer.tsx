import { NAV, SITE, telLink, waLink } from '../config/site';
import { NavLink } from './Nav';

function Social({ label, url }: { label: string; url: string }) {
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className="link-underline">{label}</a>
  ) : (
    <span className="text-mute/70">{label} <span className="text-[10px] uppercase tracking-wideish">· link to be added</span></span>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#0b0b0b] pb-28 pt-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-4xl font-extrabold tracking-[0.3em] [font-stretch:125%]">SURPRISE</p>
            <p className="label mt-2 text-[10px] text-gold">The Men's Edit</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mute">
              A men's clothing store in H Block, Sri Ganganagar — everyday wear, shirts, ethnic wear and the essentials in between.
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-2">
            <p className="label mb-5 text-[10px] text-mute">Explore</p>
            <ul className="space-y-3 text-sm">
              {NAV.map((n) => <li key={n.href}><NavLink href={n.href} label={n.label} /></li>)}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="label mb-5 text-[10px] text-mute">Store</p>
            <address className="text-sm not-italic leading-relaxed text-ivory/80">{SITE.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <p className="mt-4 text-sm"><a href={telLink} className="link-underline">{SITE.phone.display}</a></p>
            <p className="mt-2 text-sm"><a href={waLink()} target="_blank" rel="noopener noreferrer" className="link-underline">WhatsApp enquiry</a></p>
            {!SITE.phone.confirmed && <p className="mt-2 text-[10px] uppercase tracking-wideish text-gold/80">Demo contact · to be confirmed</p>}
          </div>
          <div className="md:col-span-2">
            <p className="label mb-5 text-[10px] text-mute">Follow</p>
            <ul className="space-y-3 text-sm">
              <li><Social label="Instagram" url={SITE.social.instagram} /></li>
              <li><Social label="Facebook" url={SITE.social.facebook} /></li>
            </ul>
          </div>
        </div>

        <p aria-hidden className="pointer-events-none mt-20 select-none text-center font-display text-[22vw] font-extrabold leading-none text-white/[0.03] [font-stretch:125%]">SURPRISE</p>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-mute md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.businessNameTitle}. All rights reserved.</p>
          <p>Concept website demo — not an official or owner-approved site. Products, prices and photos are illustrative. Photos via Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV, SITE, waLink } from '../config/site';
import { scrollToTarget, lockScroll } from '../lib/scroll';
import { useStore } from '../store/Store';

export function NavLink({ href, label, onDone, className = '' }: { href: string; label: string; onDone?: () => void; className?: string }) {
  return (
    <a
      href={href}
      onClick={(e) => { e.preventDefault(); onDone?.(); setTimeout(() => scrollToTarget(href), onDone ? 380 : 0); }}
      className={`link-underline ${className}`}
    >
      {label}
    </a>
  );
}

export default function Nav() {
  const { cartCount, wishlist, setPanel, panel } = useStore();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuOpen = panel === 'menu';

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > 600 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPanel(null);
    document.addEventListener('keydown', onKey);
    return () => { lockScroll(false); document.removeEventListener('keydown', onKey); };
  }, [menuOpen, setPanel]);

  const close = () => setPanel(null);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ease-lux ${
          solid || menuOpen ? 'border-b border-white/[0.06] bg-ink/85 backdrop-blur-xl' : 'bg-transparent'
        } ${hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 md:h-20">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); close(); scrollToTarget('#home'); }}
            className="group flex items-baseline gap-2"
            aria-label={`${SITE.brand} — back to top`}
          >
            <span className="font-display text-xl font-extrabold tracking-[0.32em] [font-stretch:125%] sm:text-2xl">SURPRISE</span>
            <span className="hidden text-[10px] uppercase tracking-label text-gold lg:inline">The Men's Edit</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <NavLink href={n.href} label={n.label} className="text-[11px] font-medium uppercase tracking-label text-ivory/80 hover:text-ivory" />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <button className="btn-icon" aria-label="Search products" onClick={() => setPanel('search')}><Search size={19} /></button>
            <button className="btn-icon relative hidden xs:inline-flex" aria-label={`Wishlist, ${wishlist.length} items`} onClick={() => setPanel('wishlist')}>
              <Heart size={19} />
              {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
            </button>
            <button className="btn-icon relative" aria-label={`Shopping bag, ${cartCount} items`} onClick={() => setPanel('cart')}>
              <ShoppingBag size={19} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span key={cartCount} initial={{ scale: 0.4 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="badge">
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              className="btn-icon md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setPanel(menuOpen ? null : 'menu')}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[55] flex flex-col bg-ink px-6 pb-10 pt-24 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-col gap-2">
              {NAV.map((n, i) => (
                <motion.li key={n.href} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <NavLink href={n.href} label={n.label} onDone={close} className="font-display text-4xl font-extrabold uppercase [font-stretch:115%]" />
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                <button onClick={() => setPanel('wishlist')} className="mt-2 flex items-center gap-3 text-sm uppercase tracking-label text-mute">
                  <Heart size={16} /> Wishlist ({wishlist.length})
                </button>
              </motion.li>
            </ul>
            <div className="mt-auto space-y-3 border-t border-white/10 pt-6 text-sm text-mute">
              <p>{SITE.address.oneLine}</p>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-gold w-full justify-center">Enquire on WhatsApp</a>
              <p className="text-[11px] uppercase tracking-label text-mute/70">Demo contact · to be confirmed</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

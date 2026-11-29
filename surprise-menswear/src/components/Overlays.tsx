import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MessageCircle, Minus, Plus, Search, ShoppingBag, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import GarmentArt from '../art/GarmentArt';
import { waLink } from '../config/site';
import { categoryTitle, formatINR, PRODUCTS, type Product } from '../data/catalog';
import { scrollToTarget } from '../lib/scroll';
import { productById, useStore } from '../store/Store';
import Dialog from './Dialog';
import Media from './Media';

const Thumb = ({ p }: { p: Product }) => (
  <Media slot={p.id} alt={p.name} width={200} sizes="96px" className="h-24 w-20 shrink-0 bg-ink" fallback={<GarmentArt {...p.art} />} />
);

/* ── Quick view ─────────────────────────────────────────────────────────── */
function QuickView() {
  const { quickView: p, openQuickView, addToCart, toggleWish, wishlist } = useStore();
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [warn, setWarn] = useState(false);
  useEffect(() => { setSize(p && p.sizes.length === 1 ? p.sizes[0] : null); setQty(1); setWarn(false); }, [p]);
  const close = () => openQuickView(null);

  return (
    <Dialog open={!!p} onClose={close} label={p ? `Quick view: ${p.name}` : 'Quick view'} variant="modal">
      {p && (
        <div className="grid overflow-y-auto md:grid-cols-2">
          <Media slot={p.id} alt={`${p.name} in ${p.colorName}`} width={1000} className="aspect-[4/5] w-full bg-ink md:aspect-auto md:min-h-[560px]" fallback={<GarmentArt {...p.art} />} />
          <div className="flex flex-col p-6 sm:p-10">
            <p className="label text-gold">{categoryTitle(p.category)}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight [font-stretch:110%] sm:text-4xl">{p.name}</h2>
            <p className="mt-3 text-2xl text-ivory">{formatINR(p.price)} <span className="text-xs uppercase tracking-wideish text-mute">demo price</span></p>
            <p className="mt-5 text-ivory/70">{p.description}</p>
            <p className="mt-2 text-sm text-mute">Colour: {p.colorName}</p>

            <fieldset className="mt-7">
              <legend className={`label mb-3 text-[11px] ${warn ? 'text-gold' : 'text-mute'}`}>{warn ? 'Please select a size' : 'Sample sizes'}</legend>
              <div className="flex flex-wrap gap-2" role="radiogroup">
                {p.sizes.map((s) => (
                  <button key={s} role="radio" aria-checked={size === s} onClick={() => { setSize(s); setWarn(false); }} className={`size-chip size-chip--lg ${size === s ? 'size-chip--on' : ''}`}>{s}</button>
                ))}
              </div>
            </fieldset>

            <div className="mt-7 flex items-center gap-3">
              <div className="flex items-center border border-white/15">
                <button className="btn-icon" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
                <span className="w-8 text-center" aria-live="polite">{qty}</span>
                <button className="btn-icon" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity"><Plus size={16} /></button>
              </div>
              <button
                data-autofocus
                className="btn-gold flex-1 justify-center"
                onClick={() => { if (!size) { setWarn(true); return; } addToCart(p, size, qty); close(); }}
              >
                <ShoppingBag size={16} /> Add to Bag
              </button>
              <button className="btn-icon border border-white/15" aria-pressed={wishlist.includes(p.id)} aria-label="Toggle wishlist" onClick={() => toggleWish(p.id)}>
                <Heart size={18} className={wishlist.includes(p.id) ? 'fill-gold text-gold' : ''} />
              </button>
            </div>
            <a
              href={waLink(`Hello! I'm interested in the "${p.name}" (${p.colorName}${size ? `, size ${size}` : ''}) I saw on the Surprise The Mens Wear demo site. Is it available?`)}
              target="_blank" rel="noopener noreferrer"
              className="btn-ghost mt-3 justify-center"
            >
              <MessageCircle size={16} /> Ask about this on WhatsApp
            </a>
            <p className="mt-auto pt-8 text-xs text-mute">Demo product. Availability, price and sizes to be confirmed in store.</p>
          </div>
        </div>
      )}
    </Dialog>
  );
}

/* ── Cart drawer ────────────────────────────────────────────────────────── */
function CartDrawer() {
  const { panel, setPanel, cart, subtotal, setQty, removeLine, clearCart, cartCount } = useStore();
  const close = () => setPanel(null);
  const message = useMemo(() => {
    const lines = cart.map((l) => { const p = productById(l.id)!; return `• ${p.name} — size ${l.size} × ${l.qty}`; });
    return `Hello! I'd like to enquire about these items from the Surprise The Mens Wear demo site:\n${lines.join('\n')}\nPlease let me know about availability.`;
  }, [cart]);

  return (
    <Dialog open={panel === 'cart'} onClose={close} label="Shopping bag">
      <div className="border-b border-white/10 px-6 pb-5 pt-6">
        <h2 className="font-display text-2xl font-extrabold uppercase [font-stretch:112%]">Your bag <span className="text-gold">({cartCount})</span></h2>
        <p className="mt-1 text-xs text-mute">Demo bag — saved on this device only.</p>
      </div>
      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 p-8 text-center">
          <div className="grid h-20 w-20 place-items-center rounded-full border border-white/10"><ShoppingBag className="text-gold" /></div>
          <p className="font-display text-xl font-bold uppercase">Your bag is empty</p>
          <p className="max-w-[260px] text-sm text-mute">Add a few pieces to build your look, then send the list to the store on WhatsApp.</p>
          <button className="btn-gold" onClick={() => { close(); setTimeout(() => scrollToTarget('#shop'), 350); }}>Explore the shop</button>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-white/10 overflow-y-auto px-6">
            <AnimatePresence initial={false}>
              {cart.map((l) => {
                const p = productById(l.id)!;
                return (
                  <motion.li key={l.key} layout exit={{ opacity: 0, x: 40 }} className="flex gap-4 py-5">
                    <Thumb p={p} />
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <p className="font-medium">{p.name}</p>
                        <button className="text-mute hover:text-ivory" aria-label={`Remove ${p.name}`} onClick={() => removeLine(l.key)}><Trash2 size={16} /></button>
                      </div>
                      <p className="text-xs text-mute">Size {l.size} · {p.colorName}</p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center border border-white/15">
                          <button className="btn-icon h-8 w-8" onClick={() => setQty(l.key, l.qty - 1)} aria-label={`Decrease quantity of ${p.name}`}><Minus size={14} /></button>
                          <span className="w-7 text-center text-sm">{l.qty}</span>
                          <button className="btn-icon h-8 w-8" onClick={() => setQty(l.key, l.qty + 1)} aria-label={`Increase quantity of ${p.name}`}><Plus size={14} /></button>
                        </div>
                        <p className="text-gold">{formatINR(p.price * l.qty)}</p>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
          <div className="border-t border-white/10 p-6">
            <div className="flex justify-between text-lg"><span>Subtotal</span><span className="text-gold">{formatINR(subtotal)}</span></div>
            <p className="mt-1 text-xs text-mute">Demo prices. Online payment is not available in this demo.</p>
            <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn-gold mt-5 w-full justify-center">
              <MessageCircle size={16} /> Enquire on WhatsApp
            </a>
            <button className="mt-3 w-full text-xs uppercase tracking-wideish text-mute hover:text-ivory" onClick={clearCart}>Clear bag</button>
          </div>
        </>
      )}
    </Dialog>
  );
}

/* ── Wishlist drawer ────────────────────────────────────────────────────── */
function WishlistDrawer() {
  const { panel, setPanel, wishlist, toggleWish, openQuickView } = useStore();
  const items = wishlist.map(productById).filter(Boolean) as Product[];
  return (
    <Dialog open={panel === 'wishlist'} onClose={() => setPanel(null)} label="Wishlist">
      <div className="border-b border-white/10 px-6 pb-5 pt-6">
        <h2 className="font-display text-2xl font-extrabold uppercase [font-stretch:112%]">Wishlist <span className="text-gold">({items.length})</span></h2>
      </div>
      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
          <Heart className="text-gold" size={32} />
          <p className="text-sm text-mute">Tap the heart on any piece to save it here.</p>
          <button className="btn-ghost" onClick={() => { setPanel(null); setTimeout(() => scrollToTarget('#shop'), 350); }}>Browse the shop</button>
        </div>
      ) : (
        <ul className="flex-1 divide-y divide-white/10 overflow-y-auto px-6">
          {items.map((p) => (
            <li key={p.id} className="flex gap-4 py-5">
              <Thumb p={p} />
              <div className="flex flex-1 flex-col">
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-gold">{formatINR(p.price)} <span className="text-[10px] uppercase text-mute">demo</span></p>
                <div className="mt-auto flex gap-4 text-xs uppercase tracking-wideish">
                  <button className="text-ivory hover:text-gold" onClick={() => { setPanel(null); openQuickView(p); }}>Choose size</button>
                  <button className="text-mute hover:text-ivory" onClick={() => toggleWish(p.id)}>Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Dialog>
  );
}

/* ── Search overlay ─────────────────────────────────────────────────────── */
function SearchOverlay() {
  const { panel, setPanel, openQuickView, setFilter } = useStore();
  const [q, setQ] = useState('');
  useEffect(() => { if (panel !== 'search') setQ(''); }, [panel]);
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return PRODUCTS.filter((p) => `${p.name} ${categoryTitle(p.category)} ${p.colorName} ${p.description}`.toLowerCase().includes(s));
  }, [q]);
  const suggestions = ['Shirt', 'Kurta', 'Tee', 'Belt', 'Denim'];

  return (
    <Dialog open={panel === 'search'} onClose={() => setPanel(null)} label="Search" variant="full">
      <div className="mx-auto flex h-full w-full max-w-4xl flex-col overflow-y-auto px-4 pb-10 pt-20 sm:px-8">
        <label htmlFor="site-search" className="label text-gold">Search the edit</label>
        <div className="mt-4 flex items-center gap-4 border-b border-white/20 pb-4 focus-within:border-gold">
          <Search className="text-mute" />
          <input
            id="site-search"
            data-autofocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Shirts, kurta, denim…"
            className="w-full bg-transparent font-display text-3xl font-bold uppercase outline-none placeholder:text-white/20 sm:text-5xl"
            autoComplete="off"
          />
        </div>
        {!q && (
          <div className="mt-8 flex flex-wrap gap-2">
            {suggestions.map((s) => <button key={s} onClick={() => setQ(s)} className="size-chip size-chip--lg">{s}</button>)}
          </div>
        )}
        <p className="sr-only" aria-live="polite">{q ? `${results.length} results` : ''}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {results.map((p) => (
            <li key={p.id}>
              <button onClick={() => { setPanel(null); openQuickView(p); }} className="flex w-full items-center gap-4 bg-coal p-3 text-left transition-colors hover:bg-graphite">
                <Thumb p={p} />
                <span>
                  <span className="label block text-[10px] text-mute">{categoryTitle(p.category)}</span>
                  <span className="mt-1 block font-medium">{p.name}</span>
                  <span className="text-sm text-gold">{formatINR(p.price)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        {q && results.length === 0 && (
          <div className="mt-10 text-mute">
            <p>No sample products match “{q}”.</p>
            <button className="btn-ghost mt-4" onClick={() => { setFilter('all'); setPanel(null); setTimeout(() => scrollToTarget('#shop'), 350); }}>View all products</button>
          </div>
        )}
      </div>
    </Dialog>
  );
}

/* ── Toasts ─────────────────────────────────────────────────────────────── */
function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex flex-col items-center gap-2 px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="border border-gold/30 bg-coal/95 px-5 py-3 text-sm shadow-xl backdrop-blur">
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function Overlays() {
  return (<><QuickView /><CartDrawer /><WishlistDrawer /><SearchOverlay /><Toasts /></>);
}

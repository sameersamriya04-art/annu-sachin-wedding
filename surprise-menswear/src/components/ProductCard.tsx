import { motion } from 'framer-motion';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import GarmentArt from '../art/GarmentArt';
import { categoryTitle, formatINR, type Product } from '../data/catalog';
import { useStore } from '../store/Store';
import Media from './Media';
import { useTilt } from './useTilt';

export default function ProductCard({ p }: { p: Product }) {
  const { addToCart, toggleWish, wishlist, openQuickView, toast } = useStore();
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [shake, setShake] = useState(0);
  const tilt = useTilt<HTMLDivElement>(4);
  const wished = wishlist.includes(p.id);

  const add = () => {
    if (!size) { setShake((s) => s + 1); toast('Please select a size first'); return; }
    addToCart(p, size);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
      aria-label={p.name}
    >
      <div ref={tilt} className="relative aspect-[4/5] overflow-hidden bg-coal">
        <button onClick={() => openQuickView(p)} className="absolute inset-0 block h-full w-full" aria-label={`Quick view: ${p.name}`}>
          <Media
            slot={p.id}
            alt={`${p.name} in ${p.colorName}`}
            width={700}
            sizes="(min-width:1280px) 25vw, (min-width:640px) 45vw, 92vw"
            className="h-full w-full"
            imgClassName="transition-transform duration-[1200ms] ease-lux group-hover:scale-110"
            fallback={<GarmentArt {...p.art} className="transition-transform duration-[1200ms] ease-lux group-hover:scale-110" />}
          />
        </button>
        <div className="pointer-events-none absolute left-3 top-3 flex gap-2">
          {p.isNew && <span className="tag bg-ivory text-ink">New</span>}
          <span className="tag bg-black/60 text-ivory/80 backdrop-blur">Demo</span>
        </div>
        <button
          onClick={() => toggleWish(p.id)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
          className="btn-icon absolute right-2 top-2 bg-black/40 backdrop-blur"
        >
          <Heart size={17} className={`transition-all ${wished ? 'scale-110 fill-gold text-gold' : ''}`} />
        </button>
        <div className="absolute inset-x-3 bottom-3 flex translate-y-0 gap-2 opacity-100 transition-all duration-500 ease-lux lg:translate-y-4 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <button onClick={() => openQuickView(p)} className="btn-small flex-1 bg-black/70 backdrop-blur hover:bg-black">
            <Eye size={15} /> Quick View
          </button>
          <button onClick={add} className="btn-small flex-1 bg-gold text-ink hover:bg-gold-soft">
            <ShoppingBag size={15} /> Add to Bag
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="label text-[10px] text-mute">{categoryTitle(p.category)}</p>
            <h3 className="mt-1 font-medium text-ivory">{p.name}</h3>
          </div>
          <p className="whitespace-nowrap text-right">
            <span className="font-medium text-gold">{formatINR(p.price)}</span>
            <span className="block text-[10px] uppercase tracking-wideish text-mute">demo price</span>
          </p>
        </div>
        <motion.div
          key={shake}
          animate={shake ? { x: [0, -6, 6, -4, 4, 0] } : undefined}
          transition={{ duration: 0.4 }}
          className="mt-3 flex flex-wrap gap-1.5"
          role="radiogroup"
          aria-label={`Sample sizes for ${p.name}`}
        >
          {p.sizes.map((s) => (
            <button
              key={s}
              role="radio"
              aria-checked={size === s}
              onClick={() => setSize(s)}
              className={`size-chip ${size === s ? 'size-chip--on' : ''}`}
            >
              {s}
            </button>
          ))}
        </motion.div>
      </div>
    </motion.article>
  );
}

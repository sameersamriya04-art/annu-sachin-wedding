import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { useStore } from '../store/Store';
import ProductCard from './ProductCard';
import { MaskHeading } from './Reveal';

const FILTERS = [{ id: 'all', title: 'All' }, { id: 'new', title: 'New' }, ...CATEGORIES.map((c) => ({ id: c.id, title: c.title }))];

export default function Products() {
  const { filter, setFilter } = useStore();
  const [sort, setSort] = useState<'featured' | 'low' | 'high'>('featured');

  const list = useMemo(() => {
    const l = PRODUCTS.filter((p) => filter === 'all' || (filter === 'new' ? p.isNew : p.category === filter));
    if (sort === 'low') return [...l].sort((a, b) => a.price - b.price);
    if (sort === 'high') return [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [filter, sort]);

  return (
    <section id="shop" aria-labelledby="shop-title" className="bg-ink py-24 md:py-40">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label mb-5 text-gold">( Featured Pieces )</p>
            <MaskHeading lines={['The shop']} className="font-display text-5xl font-extrabold uppercase leading-[0.92] [font-stretch:112%] md:text-8xl" />
            <h2 id="shop-title" className="sr-only">Shop featured pieces</h2>
          </div>
          <p className="max-w-sm border-l border-gold/50 pl-4 text-sm text-mute">
            <strong className="font-medium text-ivory">Sample catalogue.</strong> Products, prices and sizes are demo content, not the store's live inventory or stock.
          </p>
        </div>

        <div className="sticky top-16 z-20 -mx-4 mb-10 flex flex-col gap-3 border-y border-white/[0.06] bg-ink/90 px-4 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 md:top-20 md:flex-row md:items-center md:justify-between">
          <LayoutGroup id="filters">
            <div role="tablist" aria-label="Filter products by category" className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`relative whitespace-nowrap px-4 py-2 text-[11px] font-medium uppercase tracking-wideish transition-colors ${filter === f.id ? 'text-ink' : 'text-ivory/70 hover:text-ivory'}`}
                >
                  {filter === f.id && <motion.span layoutId="filter-pill" className="absolute inset-0 bg-ivory" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="relative">{f.title}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
          <label className="flex items-center gap-3 text-[11px] uppercase tracking-wideish text-mute">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="border border-white/15 bg-coal px-3 py-2 text-ivory">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>

        <p className="sr-only" aria-live="polite">{list.length} products shown</p>
        <motion.div layout className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p) => <ProductCard key={p.id} p={p} />)}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="py-20 text-center text-mute">No sample products in this category yet.</p>}
      </div>
    </section>
  );
}

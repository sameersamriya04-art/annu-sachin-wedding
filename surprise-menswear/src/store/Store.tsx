import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';
import { PRODUCTS, type Product } from '../data/catalog';

/** Demo cart + wishlist, saved in this browser only. No payment, no real stock. */

export interface CartLine { key: string; id: string; size: string; qty: number }
type CartAction =
  | { type: 'add'; id: string; size: string; qty?: number }
  | { type: 'qty'; key: string; qty: number }
  | { type: 'remove'; key: string }
  | { type: 'clear' };

function cartReducer(state: CartLine[], a: CartAction): CartLine[] {
  switch (a.type) {
    case 'add': {
      const key = `${a.id}__${a.size}`;
      const found = state.find((l) => l.key === key);
      if (found) return state.map((l) => (l.key === key ? { ...l, qty: Math.min(10, l.qty + (a.qty ?? 1)) } : l));
      return [...state, { key, id: a.id, size: a.size, qty: a.qty ?? 1 }];
    }
    case 'qty':
      return a.qty <= 0 ? state.filter((l) => l.key !== a.key) : state.map((l) => (l.key === a.key ? { ...l, qty: Math.min(10, a.qty) } : l));
    case 'remove':
      return state.filter((l) => l.key !== a.key);
    case 'clear':
      return [];
  }
}

const read = <T,>(k: string, d: T): T => {
  try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; }
};
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

export type Panel = null | 'cart' | 'wishlist' | 'search' | 'menu';

interface Toast { id: number; text: string }

interface StoreValue {
  cart: CartLine[];
  cartCount: number;
  subtotal: number;
  addToCart: (p: Product, size: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWish: (id: string) => void;
  panel: Panel;
  setPanel: (p: Panel) => void;
  quickView: Product | null;
  openQuickView: (p: Product | null) => void;
  filter: string;
  setFilter: (f: string) => void;
  toasts: Toast[];
  toast: (text: string) => void;
}

const Ctx = createContext<StoreValue | null>(null);
export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, () =>
    read<CartLine[]>('surprise-cart', []).filter((l) => productById(l.id)),
  );
  const [wishlist, setWishlist] = useState<string[]>(() => read<string[]>('surprise-wish', []));
  const [panel, setPanel] = useState<Panel>(null);
  const [quickView, openQuickView] = useState<Product | null>(null);
  const [filter, setFilter] = useState('all');
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => write('surprise-cart', cart), [cart]);
  useEffect(() => write('surprise-wish', wishlist), [wishlist]);

  const toast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  const value = useMemo<StoreValue>(() => ({
    cart,
    cartCount: cart.reduce((n, l) => n + l.qty, 0),
    subtotal: cart.reduce((s, l) => s + (productById(l.id)?.price ?? 0) * l.qty, 0),
    addToCart: (p, size, qty = 1) => { dispatch({ type: 'add', id: p.id, size, qty }); toast(`${p.name} (${size}) added to bag`); },
    setQty: (key, qty) => dispatch({ type: 'qty', key, qty }),
    removeLine: (key) => dispatch({ type: 'remove', key }),
    clearCart: () => dispatch({ type: 'clear' }),
    wishlist,
    toggleWish: (id) => {
      const has = wishlist.includes(id);
      setWishlist((w) => (has ? w.filter((x) => x !== id) : [...w, id]));
      const p = productById(id);
      if (p) toast(has ? `Removed ${p.name} from wishlist` : `Saved ${p.name} to wishlist`);
    },
    panel, setPanel, quickView, openQuickView, filter, setFilter, toasts, toast,
  }), [cart, wishlist, panel, quickView, filter, toasts, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStore must be used inside StoreProvider');
  return v;
}

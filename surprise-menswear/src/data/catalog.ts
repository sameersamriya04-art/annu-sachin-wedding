/**
 * DEMO CATALOGUE — sample content only.
 * Categories, product names, prices and sizes below are PROPOSALS for the demo.
 * They are not the store's confirmed inventory. Edit this file freely; the whole
 * site (filters, search, cart, quick view) updates from it automatically.
 *
 * For production, replace this file with data from a product database / admin
 * dashboard via src/services/catalog.ts.
 */

import type { GarmentKind } from '../art/GarmentArt';

export type CategoryId = 'casual' | 'tshirts' | 'shirts' | 'ethnic' | 'essentials' | 'accessories';

export interface Category {
  id: CategoryId;
  title: string;
  kicker: string;
  description: string;
  art: { kind: GarmentKind; color: string; accent?: string };
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  /** Demo price in INR — not a real price. */
  price: number;
  /** Sample sizes — not real stock. */
  sizes: string[];
  colorName: string;
  description: string;
  isNew?: boolean;
  art: { kind: GarmentKind; color: string; accent?: string; backdrop?: 'dark' | 'ivory' | 'stone' };
}

export const CATEGORIES: Category[] = [
  {
    id: 'casual',
    title: 'Casual Wear',
    kicker: '01',
    description: 'Relaxed layers and clean lines for days that move between plans.',
    art: { kind: 'overshirt', color: '#2c2a27', accent: '#C6A46A' },
  },
  {
    id: 'tshirts',
    title: 'T-Shirts',
    kicker: '02',
    description: 'Crew necks, polos and everyday tees in a considered palette.',
    art: { kind: 'tee', color: '#e9e4d8' },
  },
  {
    id: 'shirts',
    title: 'Shirts',
    kicker: '03',
    description: 'Crisp collars and sharp cuffs, from the office to the evening.',
    art: { kind: 'shirt', color: '#dfe3e6' },
  },
  {
    id: 'ethnic',
    title: 'Ethnic Wear',
    kicker: '04',
    description: 'Kurtas and jackets for festivals, functions and family occasions.',
    art: { kind: 'kurta', color: '#efe6d2', accent: '#C6A46A' },
  },
  {
    id: 'essentials',
    title: 'Everyday Essentials',
    kicker: '05',
    description: 'The foundations — vests, innerwear and basics you reach for daily.',
    art: { kind: 'vest', color: '#f3f1ec' },
  },
  {
    id: 'accessories',
    title: 'Accessories',
    kicker: '06',
    description: 'Belts and finishing details that complete the look.',
    art: { kind: 'belt', color: '#1c1714', accent: '#C6A46A' },
  },
];

const ALPHA = ['S', 'M', 'L', 'XL', 'XXL'];
const WAIST = ['30', '32', '34', '36', '38'];

export const PRODUCTS: Product[] = [
  {
    id: 'p01', name: 'Heavyweight Crew Tee', category: 'tshirts', price: 799, sizes: ALPHA,
    colorName: 'Matte Black', isNew: true,
    description: 'A structured crew-neck tee with a dense hand-feel and a clean, boxy drape.',
    art: { kind: 'tee', color: '#161616', backdrop: 'stone' },
  },
  {
    id: 'p02', name: 'Oxford Button-Down Shirt', category: 'shirts', price: 1499, sizes: ALPHA,
    colorName: 'Sky White', isNew: true,
    description: 'A soft oxford weave, button-down collar and a tailored, easy fit.',
    art: { kind: 'shirt', color: '#dde4ea', backdrop: 'dark' },
  },
  {
    id: 'p03', name: 'Classic Piqué Polo', category: 'tshirts', price: 999, sizes: ALPHA,
    colorName: 'Deep Navy',
    description: 'A two-button polo in textured piqué — smart enough for anywhere.',
    art: { kind: 'polo', color: '#1d2738', backdrop: 'ivory' },
  },
  {
    id: 'p04', name: 'Festive Straight Kurta', category: 'ethnic', price: 1899, sizes: ALPHA,
    colorName: 'Ivory & Gold', isNew: true,
    description: 'A straight-cut kurta with a mandarin collar and fine contrast detailing.',
    art: { kind: 'kurta', color: '#efe6d2', accent: '#C6A46A', backdrop: 'dark' },
  },
  {
    id: 'p05', name: 'Tapered Stretch Chinos', category: 'casual', price: 1599, sizes: WAIST,
    colorName: 'Sand',
    description: 'Mid-rise chinos with a little stretch and a sharp taper to the ankle.',
    art: { kind: 'trousers', color: '#b79f7d', backdrop: 'dark' },
  },
  {
    id: 'p06', name: 'Utility Overshirt', category: 'casual', price: 1999, sizes: ALPHA,
    colorName: 'Charcoal', isNew: true,
    description: 'A layer-ready overshirt with chest pockets — wear it open or buttoned.',
    art: { kind: 'overshirt', color: '#2c2a27', accent: '#C6A46A', backdrop: 'stone' },
  },
  {
    id: 'p07', name: 'Everyday Cotton Tee', category: 'essentials', price: 499, sizes: ALPHA,
    colorName: 'Chalk White',
    description: 'A soft, breathable everyday tee — the base of every outfit.',
    art: { kind: 'tee', color: '#f1eee8', backdrop: 'dark' },
  },
  {
    id: 'p08', name: 'Classic Buckle Belt', category: 'accessories', price: 699, sizes: ['One Size'],
    colorName: 'Espresso',
    description: 'A clean-edged belt with a brushed metal buckle for daily wear.',
    art: { kind: 'belt', color: '#2a1d16', accent: '#C6A46A', backdrop: 'ivory' },
  },
  {
    id: 'p09', name: 'Slim Fit Denim', category: 'casual', price: 1799, sizes: WAIST,
    colorName: 'Indigo',
    description: 'Slim, comfortable denim with a mid wash that pairs with everything.',
    art: { kind: 'trousers', color: '#2d3d5c', backdrop: 'stone' },
  },
  {
    id: 'p10', name: 'Nehru Jacket', category: 'ethnic', price: 2499, sizes: ALPHA,
    colorName: 'Midnight',
    description: 'A sleeveless bandhgala-style jacket to layer over a kurta or shirt.',
    art: { kind: 'nehru', color: '#151a24', accent: '#C6A46A', backdrop: 'ivory' },
  },
  {
    id: 'p11', name: 'Ribbed Cotton Vest', category: 'essentials', price: 349, sizes: ALPHA,
    colorName: 'White',
    description: 'A ribbed, close-fitting vest — the essential first layer.',
    art: { kind: 'vest', color: '#f3f1ec', backdrop: 'dark' },
  },
  {
    id: 'p12', name: 'Linen Blend Shirt', category: 'shirts', price: 1699, sizes: ALPHA,
    colorName: 'Olive',
    description: 'A breathable linen-blend shirt made for warm Rajasthan afternoons.',
    art: { kind: 'shirt', color: '#5d6247', backdrop: 'ivory' },
  },
];

export const LOOKS = [
  { slot: 'look-1', title: 'The Evening Black', note: 'Tonal layers · sharp lines', art: { kind: 'overshirt' as GarmentKind, color: '#161616', accent: '#C6A46A' } },
  { slot: 'look-2', title: 'Weekend Ease', note: 'Soft tee · relaxed chinos', art: { kind: 'tee' as GarmentKind, color: '#e9e4d8' } },
  { slot: 'look-3', title: 'The Sharp Edit', note: 'Crisp shirt · clean finish', art: { kind: 'shirt' as GarmentKind, color: '#dde4ea' } },
  { slot: 'look-4', title: 'Monochrome', note: 'One colour, many textures', art: { kind: 'polo' as GarmentKind, color: '#1b1b1b' } },
  { slot: 'look-5', title: 'Festive Ready', note: 'Kurta · Nehru jacket', art: { kind: 'kurta' as GarmentKind, color: '#efe6d2', accent: '#C6A46A' } },
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export const categoryTitle = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.title ?? id;

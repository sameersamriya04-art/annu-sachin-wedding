# SURPRISE — The Men's Edit (concept website demo)

Concept demo for **Surprise The Mens Wear**, H Block, Sri Ganganagar. Not an official or owner-approved site.

## Open it on a PC
Double-click **`surprise/index.html`** (one self-contained file — no server or install needed).
Keep the PC online so the photos, Google Map and WhatsApp links load.

## Edit
- Business details, phone, WhatsApp, hours, social links → `src/config/site.ts`
- Categories, products, demo prices, sizes → `src/data/catalog.ts`
- Photos → `src/lib/media.ts` (Unsplash placeholders), or drop the owner's photos into
  `src/assets/photos/<slot>.webp` (e.g. `hero.webp`, `p01.webp`, `col-ethnic.webp`).
  If a photo can't load, a built-in garment render shows instead — never a blank box.

## Rebuild
```
cd surprise-menswear && npm install && npm run build   # writes ../surprise/index.html
```

## Confirm with the owner before launch
Phone/WhatsApp (+91 96100 66999 vs +91 98281 24194), address spelling ("Godara Collage"), opening hours,
categories, products/prices, Instagram/Facebook URLs, brand story. Remove `noindex` in `index.html` to go live.

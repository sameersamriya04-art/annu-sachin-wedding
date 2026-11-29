/**
 * PHOTO SLOTS
 * ───────────
 * Every image on the site is a named "slot". A slot is filled, in order of priority, by:
 *   1. a local file in  src/assets/photos/<slot>.(webp|avif|jpg|png)  — e.g. the owner's
 *      own shop / product photos (rebuild after adding), or
 *   2. the royalty-free Unsplash photo listed in PHOTOS below (loaded by the visitor's browser), or
 *   3. the built-in garment render (always drawn underneath, so a slot is never blank).
 *
 * Unsplash photos are free to use under the Unsplash License. They are placeholders
 * that show the mood — replace them with real photos of the store's stock before launch.
 */

const localFiles = import.meta.glob('../assets/photos/*.{webp,avif,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const LOCAL: Record<string, string> = {};
for (const [path, url] of Object.entries(localFiles)) {
  const name = path.split('/').pop()!.replace(/\.[a-z]+$/i, '');
  LOCAL[name] = url;
}

/** Unsplash photo ids per slot. Edit or delete freely. */
export const PHOTOS: Record<string, string> = {
  hero: 'photo-1506794778202-cad84cf45f1d',
  story: 'photo-1441986300917-64674bd600d8',
  about: 'photo-1490578474895-699cd4e2cf59',
  store: 'photo-1489987707025-afc232f7ea0f',

  'col-casual': 'photo-1516826957135-700dedea698c',
  'col-tshirts': 'photo-1521572163474-6864f9cf17ab',
  'col-shirts': 'photo-1596755094514-f87e34085b2c',
  'col-ethnic': 'photo-1597983073493-88cd35cf93b0',
  'col-essentials': 'photo-1523381210434-271e8be1f52b',
  'col-accessories': 'photo-1624222247344-550fb60583dc',

  'look-1': 'photo-1519085360753-af0119f7cbe7',
  'look-2': 'photo-1500648767791-00dcc994a43e',
  'look-3': 'photo-1617137968427-85924c800a22',
  'look-4': 'photo-1552374196-1ab2a1c593e8',
  'look-5': 'photo-1556905055-8f358a7a47b2',

  'act-1': 'photo-1594938298603-c8148c4dae35',
  'act-2': 'photo-1434389677669-e08b4cac3105',
  'act-3': 'photo-1507679799987-c73779587ccf',

  p01: 'photo-1583743814966-8936f5b7be1a',
  p02: 'photo-1602810318383-e386cc2a3ccf',
  p03: 'photo-1586790170083-2f9ceadc732d',
  p04: 'photo-1597983073493-88cd35cf93b0',
  p05: 'photo-1473966968600-fa801b869a1a',
  p06: 'photo-1591047139829-d91aecb6caea',
  p07: 'photo-1521572163474-6864f9cf17ab',
  p08: 'photo-1624222247344-550fb60583dc',
  p09: 'photo-1542272604-787c3835535d',
  p10: 'photo-1503341504253-dff4815485f1',
  p11: 'photo-1490481651871-ab68de25d43d',
  p12: 'photo-1622519407650-3df9883f76a5',
};

export const unsplash = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;

export interface PhotoSource {
  src: string;
  srcSet?: string;
  local: boolean;
}

export function photoFor(slot: string, width = 900): PhotoSource | null {
  if (LOCAL[slot]) return { src: LOCAL[slot], local: true };
  const id = PHOTOS[slot];
  if (!id) return null;
  const widths = [Math.round(width * 0.55), width, Math.round(width * 1.6)];
  return {
    src: unsplash(id, width),
    srcSet: widths.map((w) => `${unsplash(id, w)} ${w}w`).join(', '),
    local: false,
  };
}

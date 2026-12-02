import { useId } from 'react';

/**
 * Studio-lit garment renders (pure SVG). They sit underneath every photo slot,
 * so an image box is never empty — while a photo loads, or if it cannot load.
 */

export type GarmentKind =
  | 'tee' | 'polo' | 'shirt' | 'overshirt' | 'kurta' | 'nehru' | 'trousers' | 'belt' | 'vest';

const BODY: Record<GarmentKind, string> = {
  tee: 'M165 78 Q200 104 235 78 L292 92 L360 148 L328 198 L290 172 L292 432 Q200 444 108 432 L110 172 L72 198 L40 148 L108 92 Z',
  polo: 'M168 76 Q200 96 232 76 L292 92 L358 150 L326 198 L290 172 L292 432 Q200 444 108 432 L110 172 L74 198 L42 150 L108 92 Z',
  shirt: 'M170 64 L230 64 L298 84 L344 134 L372 336 L332 346 L300 186 L298 442 Q200 454 102 442 L100 186 L68 346 L28 336 L56 134 L102 84 Z',
  overshirt: 'M168 62 L232 62 L304 84 L352 138 L378 340 L336 350 L304 192 L304 446 L96 446 L96 192 L64 350 L22 340 L48 138 L96 84 Z',
  kurta: 'M174 66 L226 66 L290 82 L336 124 L364 334 L328 342 L296 176 L304 484 L96 484 L104 176 L72 342 L36 334 L64 124 L110 82 Z',
  nehru: 'M172 62 L228 62 L284 80 Q304 124 288 174 L298 452 Q200 464 102 452 L112 174 Q96 124 116 80 Z',
  trousers: 'M118 54 L282 54 L296 474 L222 476 L203 150 L197 150 L178 476 L104 474 Z',
  vest: 'M158 64 Q200 116 242 64 L266 66 Q262 142 302 168 L302 440 Q200 452 98 440 L98 168 Q138 142 134 66 Z',
  belt: '',
};

const BACKDROPS = {
  dark: ['#2b2824', '#121212'],
  stone: ['#5a544b', '#24221f'],
  ivory: ['#f5f1e8', '#cfc6b4'],
};

function Details({ kind, accent, dark }: { kind: GarmentKind; accent: string; dark: boolean }) {
  const line = dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.22)';
  const shade = dark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.16)';
  const btn = dark ? '#3a3a3a' : '#f4f1ea';
  const stitch = { stroke: line, strokeWidth: 1.4, strokeDasharray: '4 4', fill: 'none' } as const;

  switch (kind) {
    case 'tee':
    case 'vest':
      return (
        <>
          <path d={kind === 'tee' ? 'M165 78 Q200 104 235 78 Q200 118 165 78Z' : 'M158 64 Q200 116 242 64 Q200 130 158 64Z'} fill={shade} />
          <path d="M112 422 Q200 434 288 422" {...stitch} />
          {kind === 'tee' && <path d="M300 178 L330 192 M100 178 L70 192" {...stitch} />}
        </>
      );
    case 'polo':
      return (
        <>
          <path d="M168 76 L200 128 L182 140 L150 84 Z M232 76 L200 128 L218 140 L250 84 Z" fill={shade} />
          <rect x="193" y="96" width="14" height="88" fill={shade} opacity="0.6" />
          <circle cx="200" cy="140" r="3.5" fill={btn} /><circle cx="200" cy="166" r="3.5" fill={btn} />
          <path d="M112 422 Q200 434 288 422" {...stitch} />
        </>
      );
    case 'shirt':
    case 'overshirt':
      return (
        <>
          <path d="M170 64 L200 116 L182 126 L152 74 Z M230 64 L200 116 L218 126 L248 74 Z" fill={shade} />
          <line x1="200" y1="116" x2="200" y2="444" stroke={line} strokeWidth="1.6" />
          {[150, 200, 250, 300, 350, 400].map((y) => <circle key={y} cx="200" cy={y} r="3.6" fill={btn} />)}
          {kind === 'shirt' ? (
            <path d="M126 170 h46 v52 h-46 Z" {...stitch} />
          ) : (
            <>
              <path d="M122 166 h56 v62 h-56 Z M222 166 h56 v62 h-56 Z" {...stitch} />
              <path d="M122 166 h56 v16 h-56 Z M222 166 h56 v16 h-56 Z" fill={shade} />
            </>
          )}
          <path d="M332 346 L372 336 L368 314 L330 322 Z M68 346 L28 336 L32 314 L70 322 Z" fill={shade} />
        </>
      );
    case 'kurta':
      return (
        <>
          <rect x="174" y="50" width="52" height="18" rx="3" fill={shade} />
          <path d="M174 50 h52" stroke={accent} strokeWidth="2" />
          <line x1="200" y1="68" x2="200" y2="214" stroke={accent} strokeWidth="1.6" />
          {[92, 124, 156, 188].map((y) => <circle key={y} cx="200" cy={y} r="3.4" fill={accent} />)}
          <path d="M104 400 L104 484 M296 400 L296 484" stroke={line} strokeWidth="2" />
          <path d="M100 470 H300" stroke={accent} strokeWidth="1.4" strokeDasharray="2 5" />
        </>
      );
    case 'nehru':
      return (
        <>
          <rect x="172" y="46" width="56" height="18" rx="3" fill={shade} />
          <line x1="200" y1="64" x2="200" y2="456" stroke="rgba(0,0,0,0.5)" strokeWidth="2" />
          {[110, 160, 210, 260, 310, 360].map((y) => <circle key={y} cx="200" cy={y} r="4" fill={accent} />)}
          <path d="M126 176 h40 M236 176 h40 M124 318 h48 M228 318 h48" stroke={line} strokeWidth="3" />
        </>
      );
    case 'trousers':
      return (
        <>
          <rect x="118" y="54" width="164" height="26" fill={shade} />
          {[140, 180, 220, 260].map((x) => <rect key={x} x={x} y="54" width="6" height="26" fill="rgba(0,0,0,0.25)" />)}
          <path d="M200 80 V150" stroke={line} strokeWidth="1.6" />
          <path d="M124 92 Q150 110 160 86 M276 92 Q250 110 240 86" {...stitch} />
          <path d="M150 120 L142 470 M250 120 L258 470" stroke={line} strokeWidth="1" opacity="0.7" />
        </>
      );
    default:
      return null;
  }
}

export interface GarmentArtProps {
  kind: GarmentKind;
  color: string;
  accent?: string;
  backdrop?: keyof typeof BACKDROPS;
  hanger?: boolean;
  className?: string;
  /** 'meet' shows the whole garment, 'slice' fills the box (for large editorial frames). */
  fit?: 'meet' | 'slice';
}

const isDarkColor = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 110;
};

export default function GarmentArt({
  kind, color, accent = '#C6A46A', backdrop = 'dark', hanger, className, fit = 'meet',
}: GarmentArtProps) {
  const uid = useId().replace(/:/g, '');
  const [c1, c2] = BACKDROPS[backdrop];
  const dark = isDarkColor(color);
  const showHanger = hanger ?? ['tee', 'polo', 'shirt', 'overshirt', 'kurta', 'nehru', 'vest'].includes(kind);

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio={fit === 'slice' ? 'xMidYMid slice' : 'xMidYMid meet'}
      className={className}
      role="presentation"
      aria-hidden="true"
      style={{ background: c2 }}
    >
      <defs>
        <radialGradient id={`bg${uid}`} cx="50%" cy="34%" r="75%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </radialGradient>
        <linearGradient id={`lt${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity={dark ? 0.16 : 0.32} />
          <stop offset="45%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity={dark ? 0.5 : 0.28} />
        </linearGradient>
        <clipPath id={`cl${uid}`}><path d={BODY[kind]} /></clipPath>
        <filter id={`bl${uid}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
        <filter id={`nz${uid}`}>
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.09 0" />
        </filter>
      </defs>

      <rect width="400" height="500" fill={`url(#bg${uid})`} />
      <ellipse cx="200" cy="486" rx="150" ry="14" fill="#000" opacity="0.35" filter={`url(#bl${uid})`} />

      {kind === 'belt' ? (
        <g>
          <path d="M60 300 C 90 180, 310 180, 340 260 S 250 380, 150 330" fill="none" stroke={color} strokeWidth="44" strokeLinecap="round" />
          <path d="M60 300 C 90 180, 310 180, 340 260 S 250 380, 150 330" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="38" strokeDasharray="3 6" strokeLinecap="round" />
          <path d="M60 300 C 90 180, 310 180, 340 260" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="6" transform="translate(0 -16)" />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={232 + i * 22} cy={334 - i * 9} r="3.4" fill="#000" opacity="0.7" />)}
          <rect x="34" y="262" width="66" height="78" rx="10" fill="none" stroke={accent} strokeWidth="10" />
          <rect x="34" y="262" width="66" height="78" rx="10" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
          <line x1="67" y1="270" x2="67" y2="332" stroke={accent} strokeWidth="7" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {showHanger && (
            <g fill="none" stroke={accent} strokeLinecap="round">
              <path d="M200 70 L200 40 Q200 18 216 18 Q232 18 232 34" strokeWidth="5" />
              <path d="M200 70 L118 96 M200 70 L282 96" strokeWidth="6" opacity="0.9" />
            </g>
          )}
          <path d={BODY[kind]} fill={color} />
          <g clipPath={`url(#cl${uid})`}>
            <rect width="400" height="500" filter={`url(#nz${uid})`} />
            <path d="M150 200 Q170 320 140 440 M250 210 Q236 330 262 440 M200 300 Q190 380 205 450" stroke="#000" strokeWidth="22" opacity={dark ? 0.35 : 0.1} fill="none" filter={`url(#bl${uid})`} />
            <path d="M120 120 Q150 220 130 300" stroke="#fff" strokeWidth="26" opacity={dark ? 0.06 : 0.22} fill="none" filter={`url(#bl${uid})`} />
            <Details kind={kind} accent={accent} dark={dark} />
          </g>
          <path d={BODY[kind]} fill={`url(#lt${uid})`} />
        </g>
      )}
    </svg>
  );
}

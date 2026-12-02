import { useState, type ReactNode } from 'react';
import { photoFor } from '../lib/media';

interface MediaProps {
  slot: string;
  alt: string;
  /** Rendered underneath the photo — shows while loading and if the photo fails. */
  fallback: ReactNode;
  width?: number;
  sizes?: string;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
}

/** A photo slot that can never appear blank. */
export default function Media({ slot, alt, fallback, width = 900, sizes, eager, className = '', imgClassName = '' }: MediaProps) {
  const photo = photoFor(slot, width);
  const [state, setState] = useState<'loading' | 'ok' | 'failed'>('loading');

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 [&>svg]:h-full [&>svg]:w-full" aria-hidden={state === 'ok'}>
        {fallback}
      </div>
      {photo && state !== 'failed' && (
        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={sizes ?? '(min-width: 1024px) 33vw, 90vw'}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          // @ts-expect-error — valid HTML attribute, not yet in React 18 types
          fetchpriority={eager ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onLoad={() => setState('ok')}
          onError={() => setState('failed')}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${state === 'ok' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
      {(!photo || state === 'failed') && <span className="sr-only">{alt}</span>}
    </div>
  );
}

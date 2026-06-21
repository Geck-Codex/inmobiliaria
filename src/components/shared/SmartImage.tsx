import { useState } from 'react';
import { cn } from '../../lib/cn';

interface Props {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

const FALLBACK =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
      <rect width="100%" height="100%" fill="#e2e8f0"/>
      <g fill="#94a3b8" font-family="sans-serif" text-anchor="middle">
        <text x="50%" y="48%" font-size="42">🏠</text>
        <text x="50%" y="58%" font-size="20">Imagen no disponible</text>
      </g>
    </svg>`
  );

/** Imagen con lazy-load, fade-in al cargar y fallback si falla. */
export function SmartImage({ src, alt, className, eager }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed ? FALLBACK : src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        setFailed(true);
        setLoaded(true);
      }}
      className={cn(
        'transition-opacity duration-700',
        loaded ? 'opacity-100' : 'opacity-0',
        className
      )}
    />
  );
}

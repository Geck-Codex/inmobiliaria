import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SmartImage } from './SmartImage';
import { cn } from '../../lib/cn';

interface Props {
  images: string[];
  alt: string;
  className?: string;
  imgClassName?: string;
  rounded?: boolean;
  showDots?: boolean;
}

/** Carrusel de imágenes con flechas y soporte de swipe táctil. */
export function Gallery({
  images,
  alt,
  className,
  imgClassName,
  rounded = true,
  showDots = true,
}: Props) {
  const [i, setI] = useState(0);
  const [touchX, setTouchX] = useState<number | null>(null);
  const n = images.length;

  const go = (dir: number, e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    setI((prev) => (prev + dir + n) % n);
  };

  return (
    <div
      className={cn('group/gal relative overflow-hidden', className)}
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        setTouchX(null);
      }}
    >
      <SmartImage
        src={images[i]}
        alt={`${alt} — imagen ${i + 1} de ${n}`}
        className={cn('h-full w-full object-cover', imgClassName)}
      />

      {n > 1 && (
        <>
          <button
            type="button"
            aria-label="Imagen anterior"
            onClick={(e) => go(-1, e)}
            className={cn(
              'absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition hover:bg-black/65 group-hover/gal:opacity-100 focus-visible:opacity-100',
              rounded && 'rounded-full'
            )}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Imagen siguiente"
            onClick={(e) => go(1, e)}
            className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition hover:bg-black/65 group-hover/gal:opacity-100 focus-visible:opacity-100"
          >
            <ChevronRight size={18} />
          </button>

          {showDots && (
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, idx) => (
                <span
                  key={idx}
                  className={cn(
                    'h-1.5 rounded-full bg-white transition-all',
                    idx === i ? 'w-4 opacity-100' : 'w-1.5 opacity-60'
                  )}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

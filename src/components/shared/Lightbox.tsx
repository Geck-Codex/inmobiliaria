import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface Props {
  images: string[] | null;
  alt: string;
  startIndex?: number;
  onClose: () => void;
}

/** Galería inmersiva a pantalla completa con navegación por teclado. */
export function Lightbox({ images, alt, startIndex = 0, onClose }: Props) {
  const [i, setI] = useState(startIndex);
  const [prevImages, setPrevImages] = useState(images);
  const n = images?.length ?? 0;

  // Reinicia el índice al abrir una galería distinta (patrón recomendado de
  // React: ajustar estado durante el render en vez de un efecto).
  if (images !== prevImages) {
    setPrevImages(images);
    setI(startIndex);
  }

  const go = useCallback(
    (dir: number) => setI((p) => (p + dir + n) % n),
    [n]
  );

  useEffect(() => {
    if (!images) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [images, go, onClose]);

  return (
    <AnimatePresence>
      {images && (
        <motion.div
          className="fixed inset-0 z-[1100] flex flex-col bg-black/95"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${alt}`}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white/80">
            <span className="text-sm tabular-nums">
              {i + 1} / {n}
            </span>
            <button
              type="button"
              aria-label="Cerrar galería"
              onClick={onClose}
              className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/20 transition hover:bg-white/10"
            >
              <X size={20} />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="flex h-full w-full items-center justify-center"
              >
                <SmartImage
                  src={images[i]}
                  alt={`${alt} — ${i + 1}`}
                  eager
                  className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>

            {n > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Anterior"
                  onClick={() => go(-1)}
                  className="absolute left-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  aria-label="Siguiente"
                  onClick={() => go(1)}
                  className="absolute right-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </div>

          {n > 1 && (
            <div className="flex justify-center gap-2 overflow-x-auto px-4 pb-6 no-scrollbar">
              {images.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setI(idx)}
                  aria-label={`Imagen ${idx + 1}`}
                  className={`h-16 w-24 shrink-0 overflow-hidden rounded-md ring-2 transition ${
                    idx === i ? 'ring-white' : 'ring-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

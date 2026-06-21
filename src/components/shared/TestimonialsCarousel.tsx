import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '../../data/agents';
import { SmartImage } from './SmartImage';
import { cn } from '../../lib/cn';

export function Stars({ n, className }: { n: number; className?: string }) {
  return (
    <div className={cn('flex gap-0.5', className)} aria-label={`${n} de 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={15}
          className={i < n ? 'fill-amber-400 text-amber-400' : 'text-line'}
        />
      ))}
    </div>
  );
}

export function TestimonialsCarousel({ className }: { className?: string }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const n = testimonials.length;
  const t = testimonials[i];

  const go = (d: number) => {
    setDir(d);
    setI((prev) => (prev + d + n) % n);
  };

  return (
    <div className={cn('relative mx-auto max-w-2xl text-center', className)}>
      <Quote size={44} className="mx-auto text-brand/25" />
      <div className="relative mt-2 min-h-[200px] sm:min-h-[180px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.figure
            key={t.id}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.35 }}
          >
            <blockquote className="text-pretty text-lg font-medium leading-relaxed text-ink sm:text-xl">
              “{t.text}”
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-center gap-3">
              <SmartImage
                src={t.photo}
                alt={t.name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-semibold text-ink">{t.name}</p>
                <p className="text-sm text-muted">{t.location}</p>
              </div>
              <Stars n={t.rating} className="ml-2" />
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Anterior"
          onClick={() => go(-1)}
          className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-line text-ink transition hover:bg-surface-2"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-1.5">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Testimonio ${idx + 1}`}
              onClick={() => {
                setDir(idx > i ? 1 : -1);
                setI(idx);
              }}
              className={cn(
                'h-2 rounded-full transition-all',
                idx === i ? 'w-6 bg-brand' : 'w-2 bg-line'
              )}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Siguiente"
          onClick={() => go(1)}
          className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-line text-ink transition hover:bg-surface-2"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

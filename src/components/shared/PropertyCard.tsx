import { Heart, MapPin, Scale, Eye, View } from 'lucide-react';
import type { Property } from '../../data/properties';
import { formatMXN } from '../../lib/format';
import { useStore } from '../../lib/store';
import { cn } from '../../lib/cn';
import { Gallery } from './Gallery';
import { Badges, Specs, typeLabel } from './PropertyBits';
import { useToast } from './Toast';

interface Props {
  property: Property;
  onQuickView?: (p: Property) => void;
  onHover?: (id: string | null) => void;
  active?: boolean;
  className?: string;
  /** layout horizontal para vistas tipo lista/portal */
  horizontal?: boolean;
}

export function PropertyCard({
  property: p,
  onQuickView,
  onHover,
  active,
  className,
  horizontal,
}: Props) {
  const { isFavorite, toggleFavorite, isComparing, toggleCompare, maxCompare } =
    useStore();
  const toast = useToast();
  const fav = isFavorite(p.id);
  const cmp = isComparing(p.id);

  const onFav = () => {
    toggleFavorite(p.id);
    toast(fav ? 'Quitado de favoritos' : 'Guardado en favoritos', 'fav');
  };
  const onCmp = () => {
    const wasComparing = cmp;
    const ok = toggleCompare(p.id);
    if (wasComparing) toast('Quitado del comparador', 'compare');
    else if (ok) toast('Agregado al comparador', 'compare');
    else toast(`Máximo ${maxCompare} para comparar`, 'info');
  };

  return (
    <article
      onMouseEnter={() => onHover?.(p.id)}
      onMouseLeave={() => onHover?.(null)}
      className={cn(
        'group flex overflow-hidden rounded-theme bg-surface shadow-card ring-1 ring-line transition-all duration-300 hover:shadow-float',
        active && 'ring-2 ring-brand',
        horizontal ? 'flex-col sm:flex-row' : 'flex-col',
        className
      )}
    >
      <div
        className={cn(
          'relative shrink-0',
          horizontal ? 'sm:w-64' : 'w-full'
        )}
      >
        <Gallery
          images={p.images}
          alt={p.title}
          className={cn(horizontal ? 'h-52 sm:h-full' : 'h-52')}
        />
        <Badges badges={p.badges} className="absolute left-3 top-3 z-[1]" />

        {/* favorito */}
        <button
          type="button"
          aria-label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          aria-pressed={fav}
          onClick={onFav}
          className="absolute right-3 top-3 z-[1] grid h-9 w-9 place-items-center rounded-full bg-white/85 text-ink shadow-sm backdrop-blur transition hover:scale-110"
        >
          <Heart
            size={18}
            className={cn(
              'transition-colors',
              fav ? 'fill-rose-500 text-rose-500' : 'text-slate-600'
            )}
          />
        </button>

        {p.has360 && (
          <span className="absolute bottom-3 right-3 z-[1] inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            <View size={13} /> 360°
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-xl font-bold text-ink">
            {formatMXN(p.price)}
            {p.operation === 'rentar' && (
              <span className="text-sm font-medium text-muted"> /mes</span>
            )}
          </p>
          <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted">
            {p.operation}
          </span>
        </div>

        {p.oldPrice && (
          <p className="text-sm text-muted line-through">
            {formatMXN(p.oldPrice)}
          </p>
        )}

        <h3 className="mt-1 line-clamp-1 font-semibold text-ink">{p.title}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-sm text-muted">
          <MapPin size={14} className="text-brand" />
          {p.colonia}, {p.city}
        </p>

        <div className="mt-3">
          <Specs p={p} />
        </div>

        <div className="mt-2 flex items-center gap-3 text-xs text-muted">
          {p.area > 0 && (
            <span>{formatMXN(Math.round(p.price / p.area))}/ft²</span>
          )}
          {p.itinEligible && (
            <span className="inline-flex items-center gap-1 font-semibold text-accent">
              ✓ ITIN
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-4">
          <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand">
            {typeLabel[p.type]}
          </span>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              aria-label={cmp ? 'Quitar del comparador' : 'Comparar'}
              aria-pressed={cmp}
              title={`Comparar (máx. ${maxCompare})`}
              onClick={onCmp}
              className={cn(
                'grid h-9 w-9 place-items-center rounded-full ring-1 transition',
                cmp
                  ? 'bg-brand text-brand-fg ring-brand'
                  : 'bg-surface text-muted ring-line hover:text-brand hover:ring-brand'
              )}
            >
              <Scale size={16} />
            </button>
            {onQuickView && (
              <button
                type="button"
                onClick={() => onQuickView(p)}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 text-sm font-semibold text-brand-fg transition hover:opacity-90"
              >
                <Eye size={15} /> Ver
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

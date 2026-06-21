import { Heart, MapPin, Scale, View } from 'lucide-react';
import type { Property } from '../../data/properties';
import { formatMXN } from '../../lib/format';
import { useStore } from '../../lib/store';
import { cn } from '../../lib/cn';
import { Modal } from './Modal';
import { Gallery } from './Gallery';
import { Badges, Specs, typeLabel } from './PropertyBits';
import { LeadForm } from './LeadForm';
import { MapView } from './MapView';

interface Props {
  property: Property | null;
  onClose: () => void;
}

export function QuickViewModal({ property: p, onClose }: Props) {
  const { isFavorite, toggleFavorite, isComparing, toggleCompare } = useStore();

  return (
    <Modal open={!!p} onClose={onClose} label={p ? p.title : 'Propiedad'}>
      {p && (
        <div>
          <div className="relative">
            <Gallery
              images={p.images}
              alt={p.title}
              className="h-64 sm:h-80"
              rounded={false}
            />
            <Badges badges={p.badges} className="absolute left-4 top-4" />
            {p.has360 && (
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <View size={14} /> Tour virtual 360°
              </span>
            )}
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand">
                    {typeLabel[p.type]}
                  </span>
                  <span className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-muted">
                    {p.operation}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-ink">{p.title}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-muted">
                  <MapPin size={16} className="text-brand" />
                  {p.colonia}, {p.city}
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-extrabold text-brand">
                  {formatMXN(p.price)}
                </p>
                {p.operation === 'rentar' && (
                  <p className="text-sm text-muted">por mes</p>
                )}
                {p.oldPrice && (
                  <p className="text-sm text-muted line-through">
                    {formatMXN(p.oldPrice)}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 rounded-theme bg-surface-2/60 p-4">
              <Specs p={p} iconSize={18} className="text-[15px]" />
            </div>

            <p className="mt-5 leading-relaxed text-muted">{p.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => toggleFavorite(p.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-theme px-4 py-2.5 text-sm font-semibold ring-1 transition',
                  isFavorite(p.id)
                    ? 'bg-rose-50 text-rose-600 ring-rose-200'
                    : 'bg-surface text-ink ring-line hover:ring-brand'
                )}
              >
                <Heart
                  size={16}
                  className={cn(isFavorite(p.id) && 'fill-rose-500 text-rose-500')}
                />
                {isFavorite(p.id) ? 'En favoritos' : 'Guardar'}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(p.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-theme px-4 py-2.5 text-sm font-semibold ring-1 transition',
                  isComparing(p.id)
                    ? 'bg-brand text-brand-fg ring-brand'
                    : 'bg-surface text-ink ring-line hover:ring-brand'
                )}
              >
                <Scale size={16} />
                {isComparing(p.id) ? 'Comparando' : 'Comparar'}
              </button>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
                  Ubicación
                </h3>
                <div className="h-56 overflow-hidden rounded-theme ring-1 ring-line">
                  <MapView properties={[p]} activeId={p.id} className="h-full" />
                </div>
              </div>
              <div>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
                  Agenda una visita
                </h3>
                <LeadForm compact context={p.title} />
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

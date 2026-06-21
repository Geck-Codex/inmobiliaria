import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Filters } from '../../lib/filters';
import { PRICE_BOUNDS, countActiveFilters } from '../../lib/filters';
import type { PropertyType } from '../../data/properties';
import { cn } from '../../lib/cn';
import { PriceRangeSlider } from './PriceRangeSlider';

interface Props {
  filters: Filters;
  onChange: (next: Filters) => void;
  resultCount?: number;
  className?: string;
  /** 'hero' = grande centrado; 'bar' = compacto horizontal */
  variant?: 'hero' | 'bar';
}

const types: { value: PropertyType; label: string }[] = [
  { value: 'casa', label: 'Casa' },
  { value: 'departamento', label: 'Departamento' },
  { value: 'terreno', label: 'Terreno' },
  { value: 'oficina', label: 'Oficina' },
];

const selectCls =
  'w-full rounded-theme border border-line bg-surface px-3 py-2.5 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/30';
const labelCls = 'mb-1 block text-xs font-semibold text-muted';

export function SearchBar({
  filters,
  onChange,
  resultCount,
  className,
  variant = 'hero',
}: Props) {
  const [advanced, setAdvanced] = useState(false);
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });
  const active = countActiveFilters(filters);

  const toggleType = (t: PropertyType) =>
    set({
      types: filters.types.includes(t)
        ? filters.types.filter((x) => x !== t)
        : [...filters.types, t],
    });

  return (
    <div
      className={cn(
        'rounded-theme-lg bg-surface p-3 shadow-card ring-1 ring-line sm:p-4',
        className
      )}
    >
      <div
        className={cn(
          'grid gap-3',
          variant === 'hero'
            ? 'sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_auto]'
            : 'sm:grid-cols-[1.5fr_1fr_auto]'
        )}
      >
        {/* Ubicación / texto */}
        <div>
          {variant === 'hero' && (
            <label htmlFor="q" className={labelCls}>
              Ubicación
            </label>
          )}
          <div className="relative">
            <Search
              size={18}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              id="q"
              value={filters.query}
              onChange={(e) => set({ query: e.target.value })}
              placeholder="Colonia, ciudad o palabra clave"
              className={cn(selectCls, 'pl-10')}
            />
            {filters.query && (
              <button
                type="button"
                aria-label="Limpiar búsqueda"
                onClick={() => set({ query: '' })}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Operación */}
        <div>
          {variant === 'hero' && <span className={labelCls}>Operación</span>}
          <div className="flex rounded-theme bg-surface-2 p-1">
            {(['todas', 'comprar', 'rentar'] as const).map((op) => (
              <button
                key={op}
                type="button"
                onClick={() => set({ operation: op })}
                className={cn(
                  'flex-1 rounded-[calc(var(--r-base)-2px)] px-2 py-1.5 text-sm font-medium capitalize transition',
                  filters.operation === op
                    ? 'bg-surface text-brand shadow-sm'
                    : 'text-muted hover:text-ink'
                )}
              >
                {op}
              </button>
            ))}
          </div>
        </div>

        {/* Tipo (solo hero) */}
        {variant === 'hero' && (
          <div>
            <label htmlFor="type" className={labelCls}>
              Tipo
            </label>
            <select
              id="type"
              value={filters.types[0] ?? ''}
              onChange={(e) =>
                set({
                  types: e.target.value
                    ? [e.target.value as PropertyType]
                    : [],
                })
              }
              className={selectCls}
            >
              <option value="">Cualquier tipo</option>
              {types.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Acciones */}
        <div className="flex items-end gap-2">
          <button
            type="button"
            onClick={() => setAdvanced((a) => !a)}
            aria-expanded={advanced}
            className="inline-flex items-center gap-1.5 rounded-theme border border-line bg-surface px-3 py-2.5 text-sm font-medium text-ink transition hover:border-brand"
          >
            <SlidersHorizontal size={16} />
            <span className="hidden sm:inline">Filtros</span>
            {active > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-bold text-brand-fg">
                {active}
              </span>
            )}
          </button>
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-theme bg-brand px-4 py-2.5 text-sm font-semibold text-brand-fg transition hover:opacity-90"
          >
            <Search size={17} />
            <span className="hidden sm:inline">Buscar</span>
            {typeof resultCount === 'number' && (
              <span className="sm:hidden">{resultCount}</span>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {advanced && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 grid gap-5 border-t border-line pt-4 sm:grid-cols-2">
              <div>
                <span className={labelCls}>Tipo de inmueble</span>
                <div className="flex flex-wrap gap-2">
                  {types.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => toggleType(t.value)}
                      className={cn(
                        'rounded-full border px-3 py-1.5 text-sm font-medium transition',
                        filters.types.includes(t.value)
                          ? 'border-brand bg-brand text-brand-fg'
                          : 'border-line bg-surface text-ink hover:border-brand'
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <span className={cn(labelCls, 'mt-4')}>Recámaras</span>
                <div className="flex flex-wrap gap-2">
                  {[0, 1, 2, 3, 4].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => set({ minBeds: b })}
                      className={cn(
                        'min-w-11 rounded-full border px-3 py-1.5 text-sm font-medium transition',
                        filters.minBeds === b
                          ? 'border-brand bg-brand text-brand-fg'
                          : 'border-line bg-surface text-ink hover:border-brand'
                      )}
                    >
                      {b === 0 ? 'Todas' : `${b}+`}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className={labelCls}>Rango de precio</span>
                <PriceRangeSlider
                  min={filters.minPrice}
                  max={filters.maxPrice}
                  onChange={(min, max) =>
                    set({ minPrice: min, maxPrice: max })
                  }
                />
                {active > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      set({
                        operation: 'todas',
                        types: [],
                        minBeds: 0,
                        minPrice: PRICE_BOUNDS.min,
                        maxPrice: PRICE_BOUNDS.max,
                        query: '',
                      })
                    }
                    className="mt-4 text-sm font-medium text-brand hover:underline"
                  >
                    Limpiar todos los filtros
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

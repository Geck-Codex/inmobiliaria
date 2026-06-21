import { AnimatePresence, motion } from 'framer-motion';
import { Scale, X } from 'lucide-react';
import { useState } from 'react';
import { properties as ALL } from '../../data/properties';
import { formatMXN } from '../../lib/format';
import { useStore } from '../../lib/store';
import { cn } from '../../lib/cn';
import { Modal } from './Modal';
import { SmartImage } from './SmartImage';
import { typeLabel } from './PropertyBits';

const rows: Array<{ label: string; get: (p: (typeof ALL)[number]) => string }> = [
  { label: 'Precio', get: (p) => formatMXN(p.price) },
  { label: 'Operación', get: (p) => p.operation },
  { label: 'Tipo', get: (p) => typeLabel[p.type] },
  { label: 'Ubicación', get: (p) => `${p.colonia}, ${p.city}` },
  { label: 'Recámaras', get: (p) => (p.beds || '—').toString() },
  { label: 'Baños', get: (p) => (p.baths || '—').toString() },
  { label: 'Superficie', get: (p) => `${p.area.toLocaleString('en-US')} ft²` },
  { label: 'Estacionamiento', get: (p) => (p.parking || '—').toString() },
  { label: 'Precio / ft²', get: (p) => formatMXN(Math.round(p.price / p.area)) },
  { label: 'ITIN (sin SSN)', get: (p) => (p.itinEligible ? 'Sí' : 'No') },
  { label: 'Días en mercado', get: (p) => `${p.daysOnMarket}` },
  { label: 'Tour 360°', get: (p) => (p.has360 ? 'Sí' : 'No') },
];

/** Barra flotante + modal de comparación. Se monta una vez a nivel de propuesta. */
export function Comparator() {
  const { compare, toggleCompare, clearCompare } = useStore();
  const [open, setOpen] = useState(false);
  const items = compare
    .map((id) => ALL.find((p) => p.id === id))
    .filter(Boolean) as (typeof ALL)[number][];

  return (
    <>
      <AnimatePresence>
        {items.length > 0 && !open && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed inset-x-0 bottom-0 z-[900] flex justify-center px-4 pb-4"
          >
            <div className="flex w-full max-w-xl items-center gap-3 rounded-theme-lg bg-ink/95 px-4 py-3 text-bg shadow-float backdrop-blur">
              <Scale size={20} className="shrink-0" />
              <div className="flex -space-x-2">
                {items.map((p) => (
                  <img
                    key={p.id}
                    src={p.images[0]}
                    alt=""
                    className="h-9 w-9 rounded-full object-cover ring-2 ring-ink"
                  />
                ))}
              </div>
              <span className="text-sm font-medium">
                {items.length} para comparar
              </span>
              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-brand-fg"
                >
                  Comparar
                </button>
                <button
                  type="button"
                  aria-label="Vaciar comparador"
                  onClick={clearCompare}
                  className="grid h-8 w-8 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Modal open={open} onClose={() => setOpen(false)} label="Comparar propiedades">
        <div className="p-5 sm:p-6">
          <h2 className="mb-4 text-xl font-bold text-ink">
            Comparar propiedades
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr>
                  <th className="w-28 sm:w-36" />
                  {items.map((p) => (
                    <th key={p.id} className="p-2 align-top">
                      <div className="relative">
                        <SmartImage
                          src={p.images[0]}
                          alt={p.title}
                          className="h-24 w-full rounded-theme object-cover"
                        />
                        <button
                          type="button"
                          aria-label="Quitar"
                          onClick={() => toggleCompare(p.id)}
                          className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/55 text-white"
                        >
                          <X size={13} />
                        </button>
                      </div>
                      <p className="mt-2 line-clamp-2 text-left text-xs font-semibold text-ink">
                        {p.title}
                      </p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => (
                  <tr
                    key={r.label}
                    className={cn(idx % 2 === 0 && 'bg-surface-2/50')}
                  >
                    <td className="p-2.5 text-left font-medium text-muted">
                      {r.label}
                    </td>
                    {items.map((p) => (
                      <td
                        key={p.id}
                        className="p-2.5 text-center font-semibold text-ink"
                      >
                        {r.get(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {items.length < 2 && (
            <p className="mt-4 text-center text-sm text-muted">
              Agrega al menos 2 propiedades para comparar de verdad.
            </p>
          )}
        </div>
      </Modal>
    </>
  );
}

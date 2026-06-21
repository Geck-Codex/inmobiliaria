/* eslint-disable react-refresh/only-export-components -- helpers de presentación (badgeClass, typeLabel) acoplados a estos componentes */
import { Bath, Bed, Car, Maximize } from 'lucide-react';
import type { Badge, Property } from '../../data/properties';
import { cn } from '../../lib/cn';

export function badgeClass(badge: Badge): string {
  switch (badge) {
    case 'Nuevo':
      return 'bg-emerald-500 text-white';
    case 'Rebajado':
      return 'bg-rose-500 text-white';
    case 'Exclusiva':
      return 'bg-amber-500 text-white';
    case 'Tour 360°':
      return 'bg-sky-500 text-white';
    default:
      return 'bg-surface-2 text-ink';
  }
}

export function Badges({
  badges,
  className,
}: {
  badges: Badge[];
  className?: string;
}) {
  if (!badges.length) return null;
  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      {badges.map((b) => (
        <span
          key={b}
          className={cn(
            'rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide shadow-sm',
            badgeClass(b)
          )}
        >
          {b}
        </span>
      ))}
    </div>
  );
}

/** Fila de specs: recámaras, baños, m², estacionamiento. */
export function Specs({
  p,
  className,
  iconSize = 16,
}: {
  p: Property;
  className?: string;
  iconSize?: number;
}) {
  const items: Array<[React.ReactNode, string]> = [];
  if (p.type !== 'terreno' && p.type !== 'oficina')
    items.push([<Bed size={iconSize} />, `${p.beds}`]);
  if (p.type !== 'terreno')
    items.push([<Bath size={iconSize} />, `${p.baths}`]);
  items.push([
    <Maximize size={iconSize} />,
    `${p.area.toLocaleString('en-US')} ft²`,
  ]);
  if (p.parking > 0) items.push([<Car size={iconSize} />, `${p.parking}`]);

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted',
        className
      )}
    >
      {items.map(([icon, label], idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          <span className="text-brand">{icon}</span>
          {label}
        </span>
      ))}
    </div>
  );
}

export const typeLabel: Record<Property['type'], string> = {
  casa: 'Casa',
  departamento: 'Departamento',
  terreno: 'Terreno',
  oficina: 'Oficina',
};

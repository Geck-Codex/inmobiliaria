import { Briefcase, Building2, Home, Trees } from 'lucide-react';
import type { PropertyType } from '../../data/properties';
import { cn } from '../../lib/cn';

interface Props {
  value: PropertyType[];
  onChange: (types: PropertyType[]) => void;
  counts?: Record<PropertyType, number>;
  className?: string;
}

const tabs: { value: PropertyType; label: string; icon: typeof Home }[] = [
  { value: 'casa', label: 'Casas', icon: Home },
  { value: 'departamento', label: 'Departamentos', icon: Building2 },
  { value: 'terreno', label: 'Terrenos', icon: Trees },
  { value: 'oficina', label: 'Oficinas', icon: Briefcase },
];

/** Chips de filtro rápido por tipo (toggle múltiple). */
export function TypeTabs({ value, onChange, counts, className }: Props) {
  const toggle = (t: PropertyType) =>
    onChange(value.includes(t) ? value.filter((x) => x !== t) : [...value, t]);

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      <button
        type="button"
        onClick={() => onChange([])}
        className={cn(
          'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition',
          value.length === 0
            ? 'border-brand bg-brand text-brand-fg'
            : 'border-line bg-surface text-ink hover:border-brand'
        )}
      >
        Todos
      </button>
      {tabs.map(({ value: v, label, icon: Icon }) => (
        <button
          key={v}
          type="button"
          onClick={() => toggle(v)}
          className={cn(
            'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition',
            value.includes(v)
              ? 'border-brand bg-brand text-brand-fg'
              : 'border-line bg-surface text-ink hover:border-brand'
          )}
        >
          <Icon size={16} />
          {label}
          {counts && (
            <span
              className={cn(
                'rounded-full px-1.5 text-xs font-semibold',
                value.includes(v)
                  ? 'bg-white/20 text-brand-fg'
                  : 'bg-surface-2 text-muted'
              )}
            >
              {counts[v]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

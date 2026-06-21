import { ArrowDownUp } from 'lucide-react';
import { sortLabels, type SortKey } from '../../lib/filters';
import { cn } from '../../lib/cn';

interface Props {
  value: SortKey;
  onChange: (k: SortKey) => void;
  className?: string;
}

export function SortControl({ value, onChange, className }: Props) {
  return (
    <label
      className={cn(
        'inline-flex items-center gap-2 rounded-theme border border-line bg-surface px-3 py-2 text-sm text-ink',
        className
      )}
    >
      <ArrowDownUp size={16} className="text-muted" />
      <span className="hidden text-muted sm:inline">Ordenar:</span>
      <select
        aria-label="Ordenar resultados"
        value={value}
        onChange={(e) => onChange(e.target.value as SortKey)}
        className="cursor-pointer bg-transparent font-medium text-ink outline-none"
      >
        {(Object.keys(sortLabels) as SortKey[]).map((k) => (
          <option key={k} value={k}>
            {sortLabels[k]}
          </option>
        ))}
      </select>
    </label>
  );
}

import { useMemo, useState } from 'react';
import { properties as ALL } from '../data/properties';
import { applyFilters, defaultFilters, type Filters } from './filters';

/** Estado de filtros + resultados derivados + propiedad resaltada (hover). */
export function useFilters(initial?: Partial<Filters>) {
  const [filters, setFilters] = useState<Filters>({
    ...defaultFilters,
    ...initial,
  });
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const results = useMemo(() => applyFilters(ALL, filters), [filters]);

  return { filters, setFilters, results, hoveredId, setHoveredId };
}

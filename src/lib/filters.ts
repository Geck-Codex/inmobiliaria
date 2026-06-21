import type { Operation, Property, PropertyType } from '../data/properties';

export interface Filters {
  query: string; // texto: colonia / ciudad / título
  operation: Operation | 'todas';
  types: PropertyType[]; // vacío = todos
  minPrice: number;
  maxPrice: number;
  minBeds: number; // 0 = cualquiera
}

export const PRICE_BOUNDS = { min: 0, max: 2_000_000 } as const;

export const defaultFilters: Filters = {
  query: '',
  operation: 'todas',
  types: [],
  minPrice: PRICE_BOUNDS.min,
  maxPrice: PRICE_BOUNDS.max,
  minBeds: 0,
};

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/** Filtro puro y testeable sobre la lista de propiedades. */
export function applyFilters(items: Property[], f: Filters): Property[] {
  const q = normalize(f.query.trim());
  return items.filter((p) => {
    if (q) {
      const haystack = normalize(
        `${p.title} ${p.colonia} ${p.city} ${p.type}`
      );
      if (!haystack.includes(q)) return false;
    }
    if (f.operation !== 'todas' && p.operation !== f.operation) return false;
    if (f.types.length > 0 && !f.types.includes(p.type)) return false;
    if (p.price < f.minPrice || p.price > f.maxPrice) return false;
    if (f.minBeds > 0 && p.beds < f.minBeds) return false;
    return true;
  });
}

export type SortKey =
  | 'relevancia'
  | 'precio-asc'
  | 'precio-desc'
  | 'area-desc'
  | 'recientes';

export const sortLabels: Record<SortKey, string> = {
  relevancia: 'Relevancia',
  'precio-asc': 'Precio: menor a mayor',
  'precio-desc': 'Precio: mayor a menor',
  'area-desc': 'Mayor superficie',
  recientes: 'Más recientes',
};

export function sortProperties(items: Property[], key: SortKey): Property[] {
  const arr = [...items];
  switch (key) {
    case 'precio-asc':
      return arr.sort((a, b) => a.price - b.price);
    case 'precio-desc':
      return arr.sort((a, b) => b.price - a.price);
    case 'area-desc':
      return arr.sort((a, b) => b.area - a.area);
    case 'recientes':
      return arr.sort((a, b) => a.daysOnMarket - b.daysOnMarket);
    default:
      return arr;
  }
}

/** Cuenta cuántas propiedades hay por tipo bajo el resto de filtros activos. */
export function countByType(
  items: Property[],
  f: Filters
): Record<PropertyType, number> {
  const base = applyFilters(items, { ...f, types: [] });
  const counts = { casa: 0, departamento: 0, terreno: 0, oficina: 0 };
  for (const p of base) counts[p.type]++;
  return counts;
}

export function countActiveFilters(f: Filters): number {
  let n = 0;
  if (f.query.trim()) n++;
  if (f.operation !== 'todas') n++;
  if (f.types.length > 0) n++;
  if (f.minPrice > PRICE_BOUNDS.min || f.maxPrice < PRICE_BOUNDS.max) n++;
  if (f.minBeds > 0) n++;
  return n;
}

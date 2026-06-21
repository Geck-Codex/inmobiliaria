import { describe, expect, it } from 'vitest';
import {
  applyFilters,
  countActiveFilters,
  countByType,
  defaultFilters,
  sortProperties,
} from './filters';
import { properties } from '../data/properties';

describe('applyFilters', () => {
  it('sin filtros devuelve todo', () => {
    expect(applyFilters(properties, defaultFilters)).toHaveLength(
      properties.length
    );
  });

  it('filtra por texto ignorando acentos y mayúsculas', () => {
    const res = applyFilters(properties, {
      ...defaultFilters,
      query: 'HIALEAH',
    });
    expect(res.length).toBeGreaterThan(0);
    expect(res.every((p) => p.colonia === 'Hialeah')).toBe(true);
  });

  it('filtra por operación', () => {
    const res = applyFilters(properties, {
      ...defaultFilters,
      operation: 'rentar',
    });
    expect(res.every((p) => p.operation === 'rentar')).toBe(true);
  });

  it('filtra por tipo (múltiple)', () => {
    const res = applyFilters(properties, {
      ...defaultFilters,
      types: ['casa', 'terreno'],
    });
    expect(res.every((p) => p.type === 'casa' || p.type === 'terreno')).toBe(
      true
    );
  });

  it('filtra por rango de precio', () => {
    const res = applyFilters(properties, {
      ...defaultFilters,
      minPrice: 300_000,
      maxPrice: 500_000,
    });
    expect(res.length).toBeGreaterThan(0);
    expect(res.every((p) => p.price >= 300_000 && p.price <= 500_000)).toBe(
      true
    );
  });

  it('filtra por recámaras mínimas', () => {
    const res = applyFilters(properties, { ...defaultFilters, minBeds: 4 });
    expect(res.every((p) => p.beds >= 4)).toBe(true);
  });

  it('combina filtros', () => {
    const res = applyFilters(properties, {
      ...defaultFilters,
      operation: 'comprar',
      types: ['casa'],
      minBeds: 4,
    });
    expect(
      res.every(
        (p) => p.operation === 'comprar' && p.type === 'casa' && p.beds >= 4
      )
    ).toBe(true);
  });
});

describe('sortProperties', () => {
  it('ordena por precio ascendente y descendente', () => {
    const asc = sortProperties(properties, 'precio-asc');
    const desc = sortProperties(properties, 'precio-desc');
    expect(asc[0].price).toBeLessThanOrEqual(asc[asc.length - 1].price);
    expect(desc[0].price).toBeGreaterThanOrEqual(desc[desc.length - 1].price);
  });

  it('ordena por superficie descendente', () => {
    const res = sortProperties(properties, 'area-desc');
    expect(res[0].area).toBeGreaterThanOrEqual(res[1].area);
  });

  it('no muta el arreglo original', () => {
    const original = [...properties];
    sortProperties(properties, 'precio-asc');
    expect(properties).toEqual(original);
  });
});

describe('countByType', () => {
  it('cuenta por tipo respetando otros filtros pero ignorando el de tipo', () => {
    const counts = countByType(properties, {
      ...defaultFilters,
      types: ['casa'],
    });
    const totalCasas = properties.filter((p) => p.type === 'casa').length;
    expect(counts.casa).toBe(totalCasas);
    const sum = Object.values(counts).reduce((a, b) => a + b, 0);
    expect(sum).toBe(properties.length);
  });
});

describe('countActiveFilters', () => {
  it('cuenta 0 por defecto', () => {
    expect(countActiveFilters(defaultFilters)).toBe(0);
  });
  it('cuenta filtros activos', () => {
    expect(
      countActiveFilters({
        ...defaultFilters,
        query: 'roma',
        operation: 'rentar',
        minBeds: 2,
      })
    ).toBe(3);
  });
});

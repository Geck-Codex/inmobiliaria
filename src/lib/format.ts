const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export const formatUSD = (n: number) => usd.format(n);

/** Versión compacta: $1.65M, $389k */
export function formatUSDShort(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `$${m % 1 === 0 ? m : m.toFixed(2)}M`;
  }
  if (n >= 1_000) return `$${Math.round(n / 1000)}k`;
  return `$${n}`;
}

export const formatNumber = (n: number) =>
  new Intl.NumberFormat('en-US').format(n);

/** Alias retro-compatibles (el proyecto migró de MXN a USD). */
export const formatMXN = formatUSD;
export const formatMXNShort = formatUSDShort;

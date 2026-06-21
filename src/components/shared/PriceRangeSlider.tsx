import { useId } from 'react';
import { formatMXNShort } from '../../lib/format';
import { PRICE_BOUNDS } from '../../lib/filters';

interface Props {
  min: number;
  max: number;
  onChange: (min: number, max: number) => void;
  step?: number;
}

const LO = PRICE_BOUNDS.min;
const HI = PRICE_BOUNDS.max;

/** Slider de rango de precio con dos manijas accesibles. */
export function PriceRangeSlider({ min, max, onChange, step = 25_000 }: Props) {
  const id = useId();
  const pct = (v: number) => ((v - LO) / (HI - LO)) * 100;

  const handleMin = (v: number) => onChange(Math.min(v, max - step), max);
  const handleMax = (v: number) => onChange(min, Math.max(v, min + step));

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between text-sm font-semibold text-ink">
        <span>{formatMXNShort(min)}</span>
        <span className="text-muted font-medium">Precio</span>
        <span>{max >= HI ? `${formatMXNShort(HI)}+` : formatMXNShort(max)}</span>
      </div>

      <div className="relative h-6">
        {/* riel */}
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-surface-2" />
        {/* tramo activo */}
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-brand"
          style={{ left: `${pct(min)}%`, right: `${100 - pct(max)}%` }}
        />
        {/* inputs superpuestos */}
        <input
          type="range"
          aria-label="Precio mínimo"
          id={`${id}-min`}
          min={LO}
          max={HI}
          step={step}
          value={min}
          onChange={(e) => handleMin(Number(e.target.value))}
          className="range-thumb pointer-events-none absolute inset-0 h-6 w-full appearance-none bg-transparent"
        />
        <input
          type="range"
          aria-label="Precio máximo"
          id={`${id}-max`}
          min={LO}
          max={HI}
          step={step}
          value={max}
          onChange={(e) => handleMax(Number(e.target.value))}
          className="range-thumb pointer-events-none absolute inset-0 h-6 w-full appearance-none bg-transparent"
        />
      </div>

      <style>{`
        .range-thumb::-webkit-slider-thumb {
          pointer-events: auto;
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 9999px;
          background: rgb(var(--c-surface));
          border: 3px solid rgb(var(--c-brand));
          box-shadow: 0 1px 4px rgb(0 0 0 / 0.25);
          cursor: pointer;
        }
        .range-thumb::-moz-range-thumb {
          pointer-events: auto;
          height: 18px;
          width: 18px;
          border-radius: 9999px;
          background: rgb(var(--c-surface));
          border: 3px solid rgb(var(--c-brand));
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}

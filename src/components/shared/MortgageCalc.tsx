import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { calcMortgage } from '../../lib/mortgage';
import { formatMXN } from '../../lib/format';
import { cn } from '../../lib/cn';

interface Props {
  initialPrice?: number;
  className?: string;
  compact?: boolean;
}

function Field({
  label,
  value,
  suffix,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  suffix: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-ink">{label}</span>
        <span className="font-semibold text-brand">
          {label === 'Precio'
            ? formatMXN(value)
            : `${value.toLocaleString('es-MX')}${suffix}`}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface-2 accent-brand"
      />
    </label>
  );
}

export function MortgageCalc({ initialPrice = 389_000, className, compact }: Props) {
  const [price, setPrice] = useState(initialPrice);
  const [downPct, setDownPct] = useState(10);
  const [years, setYears] = useState(30);
  const [rate, setRate] = useState(6.8);

  const result = useMemo(
    () =>
      calcMortgage({
        price,
        downPaymentPct: downPct,
        years,
        annualRatePct: rate,
      }),
    [price, downPct, years, rate]
  );

  return (
    <div
      className={cn(
        'rounded-theme-lg bg-surface p-5 shadow-card ring-1 ring-line sm:p-6',
        className
      )}
    >
      <div className="mb-5 flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand/10 text-brand">
          <Calculator size={18} />
        </span>
        <h3 className="text-lg font-bold text-ink">Calculadora de hipoteca</h3>
      </div>

      <div className={cn('grid gap-5', !compact && 'sm:grid-cols-2')}>
        <div className="space-y-4">
          <Field
            label="Precio"
            value={price}
            suffix=""
            min={100_000}
            max={2_000_000}
            step={5_000}
            onChange={setPrice}
          />
          <Field
            label="Enganche"
            value={downPct}
            suffix="%"
            min={0}
            max={60}
            step={1}
            onChange={setDownPct}
          />
          <Field
            label="Plazo"
            value={years}
            suffix=" años"
            min={5}
            max={30}
            step={1}
            onChange={setYears}
          />
          <Field
            label="Tasa anual"
            value={rate}
            suffix="%"
            min={6}
            max={16}
            step={0.1}
            onChange={setRate}
          />
        </div>

        <div className="flex flex-col justify-center rounded-theme bg-brand/5 p-5 text-center ring-1 ring-brand/15">
          <p className="text-sm font-medium text-muted">Pago mensual estimado</p>
          <p className="my-1 text-3xl font-extrabold text-brand sm:text-4xl">
            {formatMXN(result.monthlyPayment)}
          </p>
          <p className="text-xs text-muted">durante {result.numPayments} meses</p>

          <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Enganche</dt>
              <dd className="font-semibold text-ink">
                {formatMXN(result.downPayment)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Monto a financiar</dt>
              <dd className="font-semibold text-ink">
                {formatMXN(result.loanAmount)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Intereses totales</dt>
              <dd className="font-semibold text-ink">
                {formatMXN(result.totalInterest)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent">
          ✓ Préstamos con ITIN
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand">
          ✓ Programa primer comprador
        </span>
      </div>
      <p className="mt-3 text-center text-[11px] text-muted">
        * Cálculo estimado con fines informativos. No es una oferta de crédito.
        Consulta opciones con o sin número de seguro social.
      </p>
    </div>
  );
}

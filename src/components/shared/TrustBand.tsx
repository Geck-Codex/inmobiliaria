import { BadgeCheck, HandCoins, Languages, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/cn';

const items = [
  {
    icon: BadgeCheck,
    title: 'Compra con ITIN',
    desc: 'Sin número de seguro social',
  },
  {
    icon: Languages,
    title: 'Asesores bilingües',
    desc: 'Te atendemos en tu idioma',
  },
  {
    icon: HandCoins,
    title: 'Enganche bajo',
    desc: 'Programas de primer comprador',
  },
  {
    icon: ShieldCheck,
    title: 'Acompañamiento total',
    desc: 'Del crédito a las llaves',
  },
];

/** Banda de confianza orientada a la comunidad hispana en EE.UU. */
export function TrustBand({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-px overflow-hidden rounded-theme-lg bg-line ring-1 ring-line lg:grid-cols-4',
        className
      )}
    >
      {items.map((it) => (
        <div
          key={it.title}
          className="flex items-center gap-3 bg-surface p-4 sm:p-5"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
            <it.icon size={20} />
          </span>
          <div>
            <p className="text-sm font-bold text-ink">{it.title}</p>
            <p className="text-xs text-muted">{it.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import type { Property } from '../../data/properties';
import { agents, services } from '../../data/agents';
import { properties } from '../../data/properties';
import { useFilters } from '../../lib/useFilters';
import { useStore } from '../../lib/store';
import { useScrolled } from '../../lib/useScrolled';
import { cn } from '../../lib/cn';
import { ThemeScope, DarkToggle } from '../../components/shared/ThemeScope';
import { SearchBar } from '../../components/shared/SearchBar';
import { TypeTabs } from '../../components/shared/TypeTabs';
import { PropertyCard } from '../../components/shared/PropertyCard';
import { MapView } from '../../components/shared/MapView';
import { MortgageCalc } from '../../components/shared/MortgageCalc';
import { Comparator } from '../../components/shared/Comparator';
import { QuickViewModal } from '../../components/shared/QuickViewModal';
import { AnimatedCounter } from '../../components/shared/AnimatedCounter';
import { Reveal } from '../../components/shared/Reveal';
import { TestimonialsCarousel } from '../../components/shared/TestimonialsCarousel';
import { LeadForm } from '../../components/shared/LeadForm';
import { SmartImage } from '../../components/shared/SmartImage';

// Tarjeta glass reutilizable + texto con degradado.
const glass =
  'border border-line bg-surface/70 backdrop-blur-xl shadow-[0_20px_60px_-24px_rgba(124,58,237,0.4)]';
const gradText =
  'bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent';
const gradBtn =
  'bg-gradient-to-r from-brand to-accent text-white shadow-[0_10px_30px_-8px_rgb(var(--c-brand)/0.6)]';

/** Malla de gradientes con blobs flotantes (respeta prefers-reduced-motion). */
function AuroraBg() {
  const reduce = useReducedMotion();
  const blob = (extra: string, delay = 0) => (
    <motion.div
      aria-hidden="true"
      className={cn('absolute rounded-full blur-3xl', extra)}
      animate={reduce ? undefined : { y: [0, -30, 0], x: [0, 18, 0] }}
      transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      {blob('left-[-10%] top-[-8%] h-[34rem] w-[34rem] bg-brand/30')}
      {blob('right-[-12%] top-[18%] h-[30rem] w-[30rem] bg-accent/25', 2)}
      {blob('bottom-[-12%] left-[28%] h-[32rem] w-[32rem] bg-fuchsia-500/20', 4)}
    </div>
  );
}

function Nav({ dark, toggleDark }: { dark: boolean; toggleDark: () => void }) {
  const scrolled = useScrolled(20);
  const { favorites } = useStore();
  return (
    <div className="fixed inset-x-0 top-0 z-[800] px-3 pt-3 sm:px-5 sm:pt-4">
      <header
        className={cn(
          'mx-auto flex h-14 max-w-6xl items-center gap-3 rounded-full px-3 transition-all sm:px-5',
          scrolled ? glass : 'border border-transparent'
        )}
      >
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Índice</span>
        </Link>
        <a href="#top" className="flex items-center gap-2">
          <span className={cn('grid h-9 w-9 place-items-center rounded-2xl text-white', gradBtn)}>
            <Sparkles size={17} aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight text-ink">Aura</span>
        </a>
        <nav className="ml-4 hidden items-center gap-5 text-sm font-medium text-muted md:flex">
          <a href="#listados" className="hover:text-ink">Explorar</a>
          <a href="#mapa" className="hover:text-ink">Mapa</a>
          <a href="#calc" className="hover:text-ink">Calculadora</a>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <DarkToggle dark={dark} onToggle={toggleDark} />
          <a
            href="#listados"
            aria-label={`Favoritos, ${favorites.length} guardadas`}
            className="relative grid h-9 w-9 place-items-center rounded-full ring-1 ring-line text-ink hover:bg-surface-2"
          >
            <Heart size={18} aria-hidden="true" />
            {favorites.length > 0 && (
              <span className={cn('absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold tabular-nums', gradBtn)}>
                {favorites.length}
              </span>
            )}
          </a>
          <a
            href="#contacto"
            className={cn('hidden rounded-full px-5 py-2 text-sm font-semibold transition hover:opacity-90 sm:inline-flex', gradBtn)}
          >
            Empezar
          </a>
        </div>
      </header>
    </div>
  );
}

export function AuroraProposal() {
  const { filters, setFilters, results, hoveredId, setHoveredId } = useFilters();
  const [quick, setQuick] = useState<Property | null>(null);
  const reduce = useReducedMotion();
  const hero = properties[1] ?? properties[0];

  return (
    <ThemeScope theme="aurora" defaultDark={false}>
      {({ dark, toggleDark }) => (
        <div id="top" className="relative">
          <AuroraBg />
          <Nav dark={dark} toggleDark={toggleDark} />

          {/* HERO */}
          <section className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-36">
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <motion.span
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn('inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-ink', glass)}
                >
                  <Zap size={14} className="text-brand" aria-hidden="true" />
                  Encuentra casa en tiempo real
                </motion.span>
                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className="mt-5 text-balance font-display text-[2.75rem] font-bold leading-[1.04] tracking-tight text-ink sm:text-6xl sm:leading-[1.02] lg:text-7xl"
                >
                  Tu casa en USA,{' '}
                  <span className={gradText}>a un toque.</span>
                </motion.h1>
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="mt-5 max-w-md text-lg text-muted"
                >
                  Busca, compara y agenda visitas desde el celular. Préstamos con
                  ITIN, en español y sin papeleo confuso.
                </motion.p>
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 }}
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <a
                    href="#listados"
                    className={cn('inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition hover:opacity-90', gradBtn)}
                  >
                    Explorar casas <ArrowRight size={18} aria-hidden="true" />
                  </a>
                  <a
                    href="#calc"
                    className={cn('inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-base font-semibold text-ink', glass)}
                  >
                    Calcular mensualidad
                  </a>
                </motion.div>
              </div>

              {/* Tarjeta glass flotante con preview de propiedad */}
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12 }}
                className="relative mx-auto w-full max-w-sm"
              >
                <div className={cn('overflow-hidden rounded-[1.75rem] p-3', glass)}>
                  <div className="overflow-hidden rounded-[1.25rem]">
                    <SmartImage
                      src={hero.images[0]}
                      alt={hero.title}
                      eager
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between px-1 pt-3">
                    <div>
                      <p className={cn('text-2xl font-bold', gradText)}>
                        ${hero.price.toLocaleString('en-US')}
                      </p>
                      <p className="flex items-center gap-1 text-sm text-muted">
                        <MapPin size={13} className="text-brand" aria-hidden="true" />
                        {hero.colonia}, {hero.city}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setQuick(hero)}
                      className={cn('rounded-full px-4 py-2 text-sm font-semibold transition hover:opacity-90', gradBtn)}
                    >
                      Ver
                    </button>
                  </div>
                </div>
                <div className={cn('absolute -left-5 bottom-6 hidden items-center gap-2 rounded-full px-4 py-2.5 sm:flex', glass)}>
                  <Star size={16} className="fill-accent text-accent" aria-hidden="true" />
                  <span className="text-sm font-semibold text-ink">4.9 · 320 reseñas</span>
                </div>
              </motion.div>
            </div>

            {/* Buscador glass */}
            <div className={cn('mt-12 rounded-[1.75rem] p-1.5', glass)}>
              <SearchBar
                filters={filters}
                onChange={setFilters}
                resultCount={results.length}
                variant="hero"
                className="border-0 bg-transparent shadow-none ring-0 backdrop-blur-0"
              />
            </div>
          </section>

          {/* LISTADOS */}
          <section id="listados" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                En tendencia <span className={gradText}>cerca de ti</span>
              </h2>
              <span className="text-sm font-medium tabular-nums text-muted">
                {results.length} disponibles
              </span>
            </Reveal>
            <TypeTabs
              value={filters.types}
              onChange={(types) => setFilters({ ...filters, types })}
              className="mt-6"
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.slice(0, 9).map((p) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  onQuickView={setQuick}
                  onHover={setHoveredId}
                  active={hoveredId === p.id}
                />
              ))}
            </div>
            {results.length === 0 && (
              <div className={cn('mt-8 rounded-[1.75rem] p-10 text-center', glass)}>
                <p className="text-lg font-semibold text-ink">Sin resultados</p>
                <p className="mt-1 text-muted">Ajusta los filtros y prueba otra vez.</p>
              </div>
            )}
          </section>

          {/* MAPA */}
          <section id="mapa" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <div className={cn('grid gap-0 overflow-hidden rounded-[1.75rem] lg:grid-cols-[1fr_1.4fr]', glass)}>
              <div className="p-8 sm:p-10">
                <span className="text-sm font-semibold uppercase tracking-wider text-brand">
                  Mapa en vivo
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Tócalas en el mapa
                </h2>
                <p className="mt-4 max-w-sm text-muted">
                  Cada punto es una casa real. Toca su precio para abrir la ficha al
                  instante, sin salir de la página.
                </p>
                <p className={cn('mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold tabular-nums text-ink', glass)}>
                  <MapPin size={15} className="text-brand" aria-hidden="true" />
                  {results.length} ubicaciones
                </p>
              </div>
              <div className="h-[55vh] min-h-[22rem] bg-surface-2">
                <MapView
                  properties={results}
                  activeId={hoveredId}
                  onHover={setHoveredId}
                  onSelect={setQuick}
                  className="h-full"
                />
              </div>
            </div>
          </section>

          {/* MÉTRICAS */}
          <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                { to: 2400, suffix: '+', label: 'Casas publicadas' },
                { to: 1850, suffix: '+', label: 'Familias felices' },
                { to: 24, suffix: 'h', label: 'Respuesta promedio' },
              ].map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08}>
                  <div className={cn('rounded-[1.5rem] p-7 text-center', glass)}>
                    <p className={cn('font-display text-5xl font-bold tabular-nums', gradText)}>
                      <AnimatedCounter to={s.to} suffix={s.suffix} />
                    </p>
                    <p className="mt-2 text-sm text-muted">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* CALCULADORA */}
          <section id="calc" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className={cn('grid items-center gap-0 overflow-hidden rounded-[1.75rem] lg:grid-cols-2', glass)}>
              <div className="p-8 sm:p-12">
                <span className="text-sm font-semibold uppercase tracking-wider text-brand">
                  Sin sorpresas
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Tu mensualidad, al instante
                </h2>
                <p className="mt-4 max-w-md text-muted">
                  Mueve los controles y mira cómo cambia tu pago en tiempo real —
                  incluso con préstamo ITIN.
                </p>
              </div>
              <div className="bg-surface-2/60 p-6 sm:p-8">
                <MortgageCalc initialPrice={389_000} compact />
              </div>
            </div>
          </section>

          {/* AGENTES */}
          <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <Reveal className="text-center">
              <h2 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                Tu equipo <span className={gradText}>bilingüe</span>
              </h2>
              <p className="mt-2 text-muted">Personas reales, respuesta inmediata.</p>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {agents.map((a, i) => (
                <Reveal key={a.id} delay={i * 0.07}>
                  <div className={cn('h-full overflow-hidden rounded-[1.5rem] transition hover:-translate-y-1', glass)}>
                    <SmartImage
                      src={a.photo}
                      alt={a.name}
                      className="aspect-square w-full object-cover"
                    />
                    <div className="p-4">
                      <p className="font-semibold text-ink">{a.name}</p>
                      <p className="text-sm text-brand">{a.specialty}</p>
                      <div className="mt-3 flex items-center justify-between text-sm text-muted">
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Star size={14} className="fill-accent text-accent" aria-hidden="true" />
                          {a.rating}
                        </span>
                        <a
                          href="#contacto"
                          className="inline-flex items-center gap-1 font-medium text-brand hover:underline"
                        >
                          <Phone size={14} aria-hidden="true" /> Contactar
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* SERVICIOS — bento glass */}
          <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => (
                <Reveal key={s.key} delay={i * 0.06}>
                  <div className={cn('h-full rounded-[1.5rem] p-6 transition hover:-translate-y-1', glass)}>
                    <span className={cn('inline-grid h-12 w-12 place-items-center rounded-2xl text-2xl text-white', gradBtn)}>
                      {['🔑', '🏷️', '📋', '📐'][i]}
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted">{s.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* TESTIMONIOS */}
          <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <Reveal className="mb-8 text-center">
              <h2 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                Lo que dicen
              </h2>
            </Reveal>
            <div className={cn('rounded-[1.75rem] p-6 sm:p-10', glass)}>
              <TestimonialsCarousel />
            </div>
          </section>

          {/* CONTACTO */}
          <section id="contacto" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className={cn('grid gap-0 overflow-hidden rounded-[1.75rem] lg:grid-cols-2', glass)}>
              <div className="relative overflow-hidden p-8 sm:p-12">
                <div className={cn('pointer-events-none absolute inset-0 opacity-90', gradBtn)} />
                <div className="relative text-white">
                  <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    Da el primer paso hoy
                  </h2>
                  <p className="mt-3 max-w-md text-white/90">
                    Déjanos tus datos y un asesor te escribe en menos de 24 horas.
                    Sin compromiso.
                  </p>
                  <ul className="mt-8 space-y-3 text-sm font-medium">
                    <li className="flex items-center gap-3">
                      <Phone size={16} aria-hidden="true" /> +1 (305) 555-0142
                    </li>
                    <li className="flex items-center gap-3">
                      <MapPin size={16} aria-hidden="true" /> 550 Biscayne Blvd, Miami, FL
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bg-surface-2/60 p-6 sm:p-8">
                <LeadForm />
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6">
            <div className={cn('flex flex-col items-center gap-3 rounded-[1.75rem] px-6 py-10 text-center', glass)}>
              <span className="flex items-center gap-2 text-xl font-bold text-ink">
                <span className={cn('grid h-9 w-9 place-items-center rounded-2xl text-white', gradBtn)}>
                  <Sparkles size={16} aria-hidden="true" />
                </span>
                Aura
              </span>
              <p className="max-w-sm text-sm text-muted">
                La forma más simple de comprar casa en USA, desde tu celular.
              </p>
              <p className="mt-2 text-xs text-muted">
                © 2026 Aura · Mockup de demostración · datos ficticios
              </p>
            </div>
          </footer>

          <QuickViewModal property={quick} onClose={() => setQuick(null)} />
          <Comparator />
        </div>
      )}
    </ThemeScope>
  );
}

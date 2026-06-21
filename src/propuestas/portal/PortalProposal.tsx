import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  Building2,
  Heart,
  LayoutGrid,
  Map as MapIcon,
  MapPin,
  Phone,
  Search,
  Users,
  X,
} from 'lucide-react';
import type { Property } from '../../data/properties';
import { agents, services } from '../../data/agents';
import { properties as ALL, recentlySold } from '../../data/properties';
import { useFilters } from '../../lib/useFilters';
import { applyFilters } from '../../lib/filters';
import {
  countByType,
  sortProperties,
  type SortKey,
} from '../../lib/filters';
import { useStore } from '../../lib/store';
import { useScrolled } from '../../lib/useScrolled';
import { cn } from '../../lib/cn';
import { ThemeScope, DarkToggle } from '../../components/shared/ThemeScope';
import { SearchBar } from '../../components/shared/SearchBar';
import { SortControl } from '../../components/shared/SortControl';
import { TypeTabs } from '../../components/shared/TypeTabs';
import { TrustBand } from '../../components/shared/TrustBand';
import { PropertyCard } from '../../components/shared/PropertyCard';
import { MapView, type MapBounds } from '../../components/shared/MapView';
import { MortgageCalc } from '../../components/shared/MortgageCalc';
import { Comparator } from '../../components/shared/Comparator';
import { QuickViewModal } from '../../components/shared/QuickViewModal';
import { AnimatedCounter } from '../../components/shared/AnimatedCounter';
import { Reveal } from '../../components/shared/Reveal';
import {
  TestimonialsCarousel,
  Stars,
} from '../../components/shared/TestimonialsCarousel';
import { LeadForm } from '../../components/shared/LeadForm';
import { SmartImage } from '../../components/shared/SmartImage';
import { Specs } from '../../components/shared/PropertyBits';
import { formatMXN } from '../../lib/format';

function Nav({ dark, toggleDark }: { dark: boolean; toggleDark: () => void }) {
  const scrolled = useScrolled(20);
  const { favorites } = useStore();
  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[800] transition-all',
        scrolled
          ? 'border-b border-line bg-surface/90 backdrop-blur shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className={cn(
            'inline-flex items-center gap-1.5 text-sm font-medium transition-colors',
            scrolled ? 'text-muted hover:text-ink' : 'text-white/80 hover:text-white'
          )}
        >
          <ArrowLeft size={16} aria-hidden="true" />{' '}
          <span className="hidden sm:inline">Índice</span>
        </Link>
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-theme bg-brand text-brand-fg">
            <Building2 size={18} aria-hidden="true" />
          </span>
          <span
            className={cn(
              'text-lg font-extrabold tracking-tight transition-colors',
              scrolled ? 'text-ink' : 'text-white'
            )}
          >
            Domus
            <span className={scrolled ? 'text-brand' : 'text-sky-300'}>Portal</span>
          </span>
        </a>
        <nav
          className={cn(
            'ml-6 hidden items-center gap-6 text-sm font-medium lg:flex',
            scrolled ? 'text-muted' : 'text-white/80'
          )}
        >
          <a href="#listados" className={scrolled ? 'hover:text-ink' : 'hover:text-white'}>Listados</a>
          <a href="#hipoteca" className={scrolled ? 'hover:text-ink' : 'hover:text-white'}>Hipoteca</a>
          <a href="#agentes" className={scrolled ? 'hover:text-ink' : 'hover:text-white'}>Agentes</a>
          <a href="#contacto" className={scrolled ? 'hover:text-ink' : 'hover:text-white'}>Contacto</a>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <DarkToggle
            dark={dark}
            onToggle={toggleDark}
            className={cn(!scrolled && 'border-white/30 text-white ring-white/30')}
          />
          <a
            href="#listados"
            className={cn(
              'relative grid h-9 w-9 place-items-center rounded-full ring-1 transition-colors',
              scrolled
                ? 'ring-line text-ink hover:bg-surface-2'
                : 'ring-white/30 text-white'
            )}
            aria-label={`Favoritos, ${favorites.length} guardadas`}
          >
            <Heart size={18} aria-hidden="true" />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[11px] font-bold tabular-nums text-white">
                {favorites.length}
              </span>
            )}
          </a>
          <a
            href="#contacto"
            className="hidden rounded-theme bg-brand px-4 py-2 text-sm font-semibold text-brand-fg hover:opacity-90 sm:inline-flex"
          >
            Contactar
          </a>
        </div>
      </div>
    </header>
  );
}

const stats = [
  { icon: Building2, to: 2400, suffix: '+', label: 'Propiedades' },
  { icon: Users, to: 1850, suffix: '+', label: 'Clientes felices' },
  { icon: Award, to: 15, suffix: '', label: 'Años de experiencia' },
  { icon: MapPin, to: 32, suffix: '', label: 'Zonas cubiertas' },
];

export function PortalProposal() {
  const { filters, setFilters, results, hoveredId, setHoveredId } =
    useFilters();
  const [quick, setQuick] = useState<Property | null>(null);
  const [view, setView] = useState<'split' | 'grid'>('split');
  const [sort, setSort] = useState<SortKey>('relevancia');
  const [area, setArea] = useState<MapBounds | null>(null);

  const counts = countByType(ALL, filters);
  const inArea = (p: Property) =>
    !area ||
    (p.lat <= area.north &&
      p.lat >= area.south &&
      p.lng <= area.east &&
      p.lng >= area.west);
  const visible = sortProperties(results.filter(inArea), sort);
  const exclusivas = applyFilters(ALL, filters).filter((p) =>
    p.badges.includes('Exclusiva')
  );

  return (
    <ThemeScope theme="portal" defaultDark={false}>
      {({ dark, toggleDark }) => (
        <div id="top">
          <Nav dark={dark} toggleDark={toggleDark} />

          {/* HERO */}
          <section className="relative overflow-hidden">
            <div className="absolute inset-0">
              <SmartImage
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=70"
                alt=""
                eager
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-bg" />
            </div>
            <div className="relative mx-auto max-w-5xl px-4 pb-8 pt-24 text-center sm:px-6 sm:pt-28">
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur"
              >
                🇺🇸 Para la comunidad hispana en Estados Unidos
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 }}
                className="mt-5 text-balance text-4xl font-extrabold leading-tight text-white sm:text-6xl"
              >
                Compra tu casa en USA.
                <br />
                <span className="text-sky-300">Hablamos tu idioma.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="mx-auto mt-4 max-w-xl text-pretty text-lg text-slate-200"
              >
                Préstamos con ITIN (sin seguro social), enganche bajo y asesores
                bilingües. Tu sueño de tener casa propia, más cerca de lo que
                crees.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16 }}
                className="mx-auto mt-8 max-w-4xl"
              >
                <SearchBar
                  filters={filters}
                  onChange={setFilters}
                  resultCount={results.length}
                  variant="hero"
                />
              </motion.div>
            </div>
          </section>

          {/* TRUST BAND */}
          <section className="mx-auto -mt-6 max-w-7xl px-4 sm:px-6">
            <TrustBand className="shadow-card" />
          </section>

          {/* LISTADOS + MAPA */}
          <section id="listados" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-ink">
                  {visible.length} propiedades
                </h2>
                <p className="text-sm text-muted">
                  {area
                    ? 'Resultados dentro del área del mapa.'
                    : 'Pasa el cursor sobre una tarjeta para ubicarla en el mapa.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {area && (
                  <button
                    type="button"
                    onClick={() => setArea(null)}
                    className="inline-flex items-center gap-1.5 rounded-theme bg-brand/10 px-3 py-2 text-sm font-medium text-brand"
                  >
                    Área del mapa
                    <X size={14} />
                  </button>
                )}
                <SortControl value={sort} onChange={setSort} />
                <div className="flex rounded-theme bg-surface-2 p-1">
                  {(['split', 'grid'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setView(v)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-[calc(var(--r-base)-2px)] px-3 py-1.5 text-sm font-medium transition',
                        view === v
                          ? 'bg-surface text-brand shadow-sm'
                          : 'text-muted hover:text-ink'
                      )}
                    >
                      {v === 'split' ? <MapIcon size={16} /> : <LayoutGrid size={16} />}
                      {v === 'split' ? 'Mapa' : 'Grilla'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <TypeTabs
              value={filters.types}
              onChange={(types) => setFilters({ ...filters, types })}
              counts={counts}
              className="mt-5"
            />

            <div
              className={cn(
                'mt-6 gap-6',
                view === 'split' ? 'lg:grid lg:grid-cols-[1fr_minmax(0,42%)]' : ''
              )}
            >
              {/* Lista */}
              <div
                className={cn(
                  'grid gap-5',
                  view === 'split'
                    ? 'sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2'
                    : 'sm:grid-cols-2 lg:grid-cols-3'
                )}
              >
                {visible.map((p) => (
                  <PropertyCard
                    key={p.id}
                    property={p}
                    onQuickView={setQuick}
                    onHover={setHoveredId}
                    active={hoveredId === p.id}
                  />
                ))}
                {visible.length === 0 && (
                  <div className="col-span-full rounded-theme border border-dashed border-line bg-surface p-12 text-center">
                    <Search size={32} className="mx-auto text-muted" />
                    <p className="mt-3 font-semibold text-ink">
                      Sin resultados
                    </p>
                    <p className="text-sm text-muted">
                      Prueba ampliar el rango de precio, mover el mapa o quitar
                      filtros.
                    </p>
                  </div>
                )}
              </div>

              {/* Mapa sticky */}
              {view === 'split' && (
                <div className="mt-6 lg:mt-0">
                  <div className="sticky top-20 h-[60vh] overflow-hidden rounded-theme-lg ring-1 ring-line lg:h-[calc(100vh-6rem)]">
                    <MapView
                      properties={visible}
                      activeId={hoveredId}
                      onHover={setHoveredId}
                      onSelect={setQuick}
                      onSearchArea={setArea}
                      autoFit={!area}
                      className="h-full"
                    />
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* STATS */}
          <section className="border-y border-line bg-surface">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className="text-center">
                  <s.icon size={28} className="mx-auto text-brand" />
                  <p className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
                    <AnimatedCounter to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="text-sm text-muted">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* EXCLUSIVAS PRE-MERCADO */}
          {exclusivas.length > 0 && (
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600">
                    ⭐ Exclusivas
                  </span>
                  <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
                    Antes que nadie
                  </h2>
                  <p className="mt-1 text-muted">
                    Propiedades exclusivas que aún no llegan a los portales.
                  </p>
                </div>
              </div>
              <div className="mt-8 flex gap-5 overflow-x-auto pb-4 no-scrollbar">
                {exclusivas.map((p) => (
                  <div key={p.id} className="w-[300px] shrink-0 sm:w-[340px]">
                    <PropertyCard property={p} onQuickView={setQuick} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* HIPOTECA */}
          <section id="hipoteca" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <Reveal>
                <span className="text-sm font-semibold uppercase tracking-wider text-brand">
                  Planea tu compra
                </span>
                <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
                  Calcula tu mensualidad al instante
                </h2>
                <p className="mt-4 text-muted">
                  Ajusta precio, enganche, plazo y tasa para ver exactamente
                  cuánto pagarías cada mes. Sin sorpresas, sin compromiso.
                </p>
                <ul className="mt-6 space-y-3">
                  {services.map((s) => (
                    <li key={s.key} className="flex gap-3">
                      <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                        ✓
                      </span>
                      <span>
                        <strong className="text-ink">{s.title}.</strong>{' '}
                        <span className="text-muted">{s.description}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1}>
                <MortgageCalc initialPrice={389_000} />
              </Reveal>
            </div>
          </section>

          {/* AGENTES */}
          <section id="agentes" className="bg-surface py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-ink sm:text-4xl">
                  Nuestro equipo
                </h2>
                <p className="mt-2 text-muted">
                  Asesores expertos listos para acompañarte.
                </p>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {agents.map((a, i) => (
                  <Reveal key={a.id} delay={i * 0.06}>
                    <div className="overflow-hidden rounded-theme bg-bg ring-1 ring-line transition hover:shadow-card">
                      <SmartImage
                        src={a.photo}
                        alt={a.name}
                        className="aspect-[4/5] w-full object-cover"
                      />
                      <div className="p-4">
                        <p className="font-bold text-ink">{a.name}</p>
                        <p className="text-sm text-brand">{a.role}</p>
                        <p className="mt-1 text-xs text-muted">{a.specialty}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <Stars n={Math.round(a.rating)} />
                          <a
                            href="#contacto"
                            className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
                          >
                            <Phone size={14} /> Contactar
                          </a>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* RECIÉN VENDIDOS */}
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <div className="flex items-end justify-between">
              <h2 className="text-3xl font-bold text-ink sm:text-4xl">
                Recién vendidos
              </h2>
              <span className="text-sm text-muted">
                Resultados que hablan por nosotros
              </span>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {recentlySold.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.08}>
                  <div className="overflow-hidden rounded-theme bg-surface ring-1 ring-line">
                    <div className="relative">
                      <SmartImage
                        src={p.images[0]}
                        alt={p.title}
                        className="h-44 w-full object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
                        Vendido · {p.soldDate}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-lg font-bold text-ink">
                        {formatMXN(p.price)}
                      </p>
                      <p className="text-sm text-muted">
                        {p.colonia}, {p.city}
                      </p>
                      <div className="mt-3">
                        <Specs p={p} />
                      </div>
                      <p className="mt-3 text-xs text-muted">
                        Vendido en {p.daysOnMarket} días
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* TESTIMONIOS */}
          <section className="bg-surface py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl">
                Lo que dicen nuestros clientes
              </h2>
              <TestimonialsCarousel className="mt-10" />
            </div>
          </section>

          {/* CTA / CONTACTO */}
          <section id="contacto" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <div className="grid items-center gap-10 rounded-theme-lg bg-brand p-8 sm:p-12 lg:grid-cols-2">
              <div className="text-brand-fg">
                <h2 className="text-3xl font-bold sm:text-4xl">
                  ¿Listo para dar el siguiente paso?
                </h2>
                <p className="mt-3 max-w-md opacity-90">
                  Déjanos tus datos y un asesor te contactará en menos de 24
                  horas. Sin compromiso.
                </p>
              </div>
              <div className="rounded-theme-lg bg-surface p-5 sm:p-6">
                <LeadForm />
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="border-t border-line bg-surface">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
              <div>
                <span className="text-lg font-extrabold text-ink">
                  Domus<span className="text-brand">Portal</span>
                </span>
                <p className="mt-3 text-sm text-muted">
                  Tu portal inmobiliario de confianza en todo México.
                </p>
              </div>
              <div>
                <p className="font-semibold text-ink">Zonas</p>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  <li>Del Valle</li>
                  <li>Polanco</li>
                  <li>Condesa</li>
                  <li>Santa Fe</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-ink">Servicios</p>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {services.map((s) => (
                    <li key={s.key}>{s.title}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-ink">Contacto</p>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  <li>+52 55 1234 5678</li>
                  <li>hola@domusportal.mx</li>
                  <li>Reforma 100, CDMX</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-line py-5 text-center text-xs text-muted">
              © 2026 DomusPortal · Mockup de demostración · Datos ficticios
            </div>
          </footer>

          <QuickViewModal property={quick} onClose={() => setQuick(null)} />
          <Comparator />
        </div>
      )}
    </ThemeScope>
  );
}

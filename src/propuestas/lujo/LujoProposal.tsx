import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  Heart,
  Plus,
  View,
} from 'lucide-react';
import type { Property } from '../../data/properties';
import { properties } from '../../data/properties';
import { agents } from '../../data/agents';
import { useStore } from '../../lib/store';
import { useScrolled } from '../../lib/useScrolled';
import { useFilters } from '../../lib/useFilters';
import { cn } from '../../lib/cn';
import { formatUSD } from '../../lib/format';
import { ThemeScope, DarkToggle } from '../../components/shared/ThemeScope';
import { SearchBar } from '../../components/shared/SearchBar';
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
import { Lightbox } from '../../components/shared/Lightbox';

const byPrice = [...properties].sort((a, b) => b.price - a.price);
const collection = byPrice.slice(0, 6);
const gallery = properties.slice(0, 5);

const kicker = 'font-mono text-[11px] uppercase tracking-[0.25em] text-muted';
const num2 = (i: number) => String(i + 1).padStart(2, '0');

function Nav({ dark, toggleDark }: { dark: boolean; toggleDark: () => void }) {
  const scrolled = useScrolled(40);
  const { favorites } = useStore();
  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[800] border-b transition-colors duration-300',
        scrolled
          ? 'border-line bg-bg/85 backdrop-blur-md'
          : 'border-transparent'
      )}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span className="hidden sm:inline">Índice</span>
        </Link>
        <a
          href="#top"
          className="mx-auto text-lg font-semibold tracking-tight text-ink"
        >
          MERIDIAN<span className="font-mono text-muted"> / arq</span>
        </a>
        <div className="flex items-center gap-2">
          <DarkToggle dark={dark} onToggle={toggleDark} />
          <a
            href="#coleccion"
            aria-label={`Favoritos, ${favorites.length} guardadas`}
            className="relative grid h-9 w-9 place-items-center border border-line text-ink transition-colors hover:bg-surface-2"
          >
            <Heart size={16} aria-hidden="true" />
            {favorites.length > 0 && (
              <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center bg-brand px-1 font-mono text-[10px] font-bold tabular-nums text-brand-fg">
                {favorites.length}
              </span>
            )}
          </a>
        </div>
      </div>
    </header>
  );
}

/** Índice maestro-detalle: filas con hairlines + panel de imagen sincronizado. */
function ResidenceIndex({ onOpen }: { onOpen: (p: Property) => void }) {
  const [active, setActive] = useState(0);
  const current = collection[active];
  return (
    <div className="grid border-t border-line lg:grid-cols-[1fr_minmax(0,40%)]">
      {/* Lista */}
      <ul>
        {collection.map((p, i) => (
          <li key={p.id} className="border-b border-line">
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => onOpen(p)}
              aria-label={`Ver ${p.title}, ${formatUSD(p.price)}`}
              className={cn(
                'group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-2 py-5 text-left transition-colors sm:gap-6 sm:px-4 sm:py-7',
                active === i ? 'bg-surface' : 'hover:bg-surface'
              )}
            >
              <span className="font-mono text-sm text-muted tabular-nums">
                {num2(i)}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-lg font-medium text-ink sm:text-2xl">
                  {p.title}
                </span>
                <span className={cn(kicker, 'mt-1 block truncate')}>
                  {p.colonia} — {p.city}
                </span>
              </span>
              <span className="flex items-center gap-4 sm:gap-8">
                <span className="hidden font-mono text-xs text-muted tabular-nums sm:block">
                  {p.area.toLocaleString('en-US')} ft²
                </span>
                <span className="text-right font-mono text-sm tabular-nums text-ink sm:text-base">
                  {formatUSD(p.price)}
                </span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Panel de imagen sincronizado (sticky en desktop) */}
      <div className="relative hidden border-l border-line lg:block">
        <div className="sticky top-14 aspect-[3/4] max-h-[calc(100vh-3.5rem)] overflow-hidden">
          {collection.map((p, i) => (
            <SmartImage
              key={p.id}
              src={p.images[0]}
              alt={p.title}
              className={cn(
                'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
                active === i ? 'opacity-100' : 'opacity-0'
              )}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/70 to-transparent p-5">
            <span className="font-mono text-[11px] uppercase tracking-widest text-white/80">
              N° {num2(active)} / {num2(collection.length - 1)}
            </span>
            {current.has360 && (
              <span className="inline-flex items-center gap-1.5 border border-white/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
                <View size={12} aria-hidden="true" /> Tour 360°
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LujoProposal() {
  const heroRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const { filters, setFilters, results, hoveredId, setHoveredId } = useFilters();
  const [quick, setQuick] = useState<Property | null>(null);
  const [lightbox, setLightbox] = useState<{ images: string[]; alt: string } | null>(
    null
  );
  const grid = (results.length ? results : byPrice).slice(0, 9);

  return (
    <ThemeScope theme="lujo" defaultDark>
      {({ dark, toggleDark }) => (
        <div id="top" className="font-sans">
          <Nav dark={dark} toggleDark={toggleDark} />

          {/* HERO — split editorial con hoja de especificaciones */}
          <section
            ref={heroRef}
            className="grid grid-cols-1 border-b border-line pt-14 lg:min-h-screen lg:grid-cols-12"
          >
            <div className="flex flex-col gap-10 px-5 py-10 sm:px-8 lg:col-span-7 lg:justify-between lg:gap-0 lg:py-14">
              <div className="flex items-center justify-between">
                <span className={kicker}>Portafolio — 2026</span>
                <span className={kicker}>N° 02 / Propuestas</span>
              </div>

              <div className="lg:py-0">
                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-2xl text-balance break-words font-display text-[2.6rem] font-medium leading-[1.02] tracking-tight text-ink sm:text-6xl sm:leading-[0.98] lg:text-[5.5rem]"
                >
                  Residencias diseñadas con precisión.
                </motion.h1>
                <motion.p
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="mt-8 max-w-md text-pretty leading-relaxed text-muted"
                >
                  Un estudio de bienes raíces para la familia latina que construyó
                  su patrimonio en Estados Unidos. Selección curada, lectura clara,
                  cero ruido.
                </motion.p>
              </div>

              {/* Hoja de especificaciones */}
              <div className="grid grid-cols-2 border-t border-line sm:grid-cols-3">
                {[
                  { k: 'Ubicaciones', v: '8 estados' },
                  { k: 'Rango', v: '$340K — $4.2M' },
                  { k: 'Tipologías', v: 'Casa · Condo · Lote' },
                ].map((s, i) => (
                  <div
                    key={s.k}
                    className={cn(
                      'py-5 pr-4',
                      i > 0 && 'sm:border-l sm:border-line sm:pl-5'
                    )}
                  >
                    <p className={kicker}>{s.k}</p>
                    <p className="mt-2 font-mono text-sm text-ink">{s.v}</p>
                  </div>
                ))}
                <a
                  href="#coleccion"
                  className="col-span-2 flex items-center justify-between border-t border-line py-5 text-ink transition-colors hover:text-brand sm:col-span-3"
                >
                  <span className="text-sm font-medium">Ver la colección</span>
                  <ArrowDownRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden border-line lg:col-span-5 lg:border-l">
              <motion.div style={reduce ? undefined : { y }} className="h-full">
                <SmartImage
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1300&q=78"
                  alt="Residencia contemporánea"
                  eager
                  className="h-72 w-full object-cover lg:h-full lg:min-h-[120%]"
                />
              </motion.div>
              <div className="absolute left-0 top-0 m-4 bg-bg/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-ink">
                Lat 25.85 · Lng −80.27
              </div>
            </div>
          </section>

          {/* ÍNDICE DE RESIDENCIAS */}
          <section id="coleccion" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className={kicker}>Índice</span>
                <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  Residencias selectas
                </h2>
              </div>
              <p className="max-w-xs text-sm text-muted">
                Pasa el cursor por cada línea para previsualizar. Haz clic para abrir
                la ficha completa.
              </p>
            </Reveal>
            <ResidenceIndex onOpen={setQuick} />
          </section>

          {/* GALERÍA — bento asimétrico */}
          <section className="border-y border-line">
            <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
              <div className="flex items-center justify-between border-b border-line py-4">
                <span className={kicker}>Archivo visual</span>
                <span className={kicker}>{gallery.length} piezas</span>
              </div>
              <div className="grid auto-rows-[180px] grid-cols-2 gap-px bg-line sm:auto-rows-[220px] lg:grid-cols-4">
                {gallery.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setLightbox({ images: p.images, alt: p.title })}
                    aria-label={`Abrir galería de ${p.title}`}
                    className={cn(
                      'group relative overflow-hidden bg-bg',
                      i === 0 && 'col-span-2 row-span-2'
                    )}
                  >
                    <SmartImage
                      src={p.images[0]}
                      alt={p.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/65 to-transparent p-3 font-mono text-[10px] uppercase tracking-widest text-white opacity-0 transition group-hover:opacity-100">
                      {p.colonia}
                      <Plus size={14} aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* MÉTRICAS */}
          <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <div className="grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {[
                { to: 480, suffix: '', label: 'Residencias intermediadas' },
                { to: 1200, suffix: 'M', label: 'En transacciones (USD)' },
                { to: 98, suffix: '%', label: 'Clientes que recomiendan' },
              ].map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className="px-2 py-10 sm:px-8">
                  <p className={kicker}>{num2(i)}</p>
                  <p className="mt-4 font-display text-5xl font-medium tabular-nums text-ink sm:text-6xl">
                    <AnimatedCounter to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* BUSCADOR + GRILLA */}
          <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
            <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
              <div>
                <span className={kicker}>Catálogo</span>
                <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  Explora las {properties.length} propiedades
                </h2>
              </div>
              <span className="font-mono text-sm tabular-nums text-muted">
                {grid.length} en vista
              </span>
            </Reveal>
            <SearchBar
              filters={filters}
              onChange={setFilters}
              resultCount={results.length}
              variant="bar"
            />
            <div className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
              {grid.map((p) => (
                <div key={p.id} className="bg-bg">
                  <PropertyCard
                    property={p}
                    onQuickView={setQuick}
                    onHover={setHoveredId}
                    active={hoveredId === p.id}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* UBICACIONES — mapa interactivo */}
          <section className="border-y border-line bg-surface">
            <div className="mx-auto grid max-w-7xl gap-px bg-line lg:grid-cols-[minmax(0,38%)_1fr]">
              <div className="bg-surface px-5 py-12 sm:px-8">
                <span className={kicker}>Cartografía</span>
                <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink">
                  Dónde están
                </h2>
                <p className="mt-4 max-w-sm text-muted">
                  Cada marca es una residencia real del catálogo. Haz clic en un
                  precio para abrir su ficha.
                </p>
                <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted">
                  {results.length} ubicaciones activas
                </p>
              </div>
              <div className="h-[60vh] bg-bg lg:h-auto">
                <MapView
                  properties={results.length ? results : byPrice}
                  activeId={hoveredId}
                  onHover={setHoveredId}
                  onSelect={setQuick}
                  className="h-full min-h-[60vh]"
                />
              </div>
            </div>
          </section>

          {/* FINANCIAMIENTO */}
          <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <div className="grid gap-px border border-line bg-line lg:grid-cols-2">
              <div className="bg-bg p-8 sm:p-12">
                <span className={kicker}>Estructura financiera</span>
                <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  Calcula tu mensualidad
                </h2>
                <p className="mt-5 max-w-md leading-relaxed text-muted">
                  Ajusta precio, enganche, plazo y tasa. El resultado se recalcula al
                  instante — incluso con préstamo ITIN, sin seguro social.
                </p>
              </div>
              <div className="bg-surface p-6 sm:p-8">
                <MortgageCalc initialPrice={1_650_000} compact />
              </div>
            </div>
          </section>

          {/* ESTUDIO / ASESORES */}
          <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
            <Reveal className="mb-10 border-b border-line pb-6">
              <span className={kicker}>El estudio</span>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Asesores principales
              </h2>
            </Reveal>
            <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
              {agents.map((a, i) => (
                <Reveal key={a.id} delay={i * 0.06} className="bg-bg">
                  <div className="group h-full p-5">
                    <div className="overflow-hidden">
                      <SmartImage
                        src={a.photo}
                        alt={a.name}
                        className="aspect-[4/5] w-full object-cover grayscale transition duration-700 group-hover:grayscale-0"
                      />
                    </div>
                    <p className="mt-4 font-mono text-xs text-muted">{num2(i)}</p>
                    <p className="mt-1 text-lg font-medium text-ink">{a.name}</p>
                    <p className={cn(kicker, 'mt-1')}>{a.specialty}</p>
                    <a
                      href="#contacto"
                      className="mt-3 inline-block font-mono text-xs text-muted transition-colors hover:text-brand"
                    >
                      {a.phone}
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* TESTIMONIOS */}
          <section className="border-y border-line bg-surface py-20">
            <div className="mx-auto max-w-5xl px-5 sm:px-8">
              <span className={cn(kicker, 'mb-8 block')}>Clientes</span>
              <TestimonialsCarousel />
            </div>
          </section>

          {/* CONTACTO */}
          <section id="contacto" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <div className="grid gap-px border border-line bg-line lg:grid-cols-2">
              <div className="bg-bg p-8 sm:p-12">
                <span className={kicker}>Contacto</span>
                <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  Hablemos de tu siguiente residencia
                </h2>
                <p className="mt-5 max-w-md leading-relaxed text-muted">
                  Una consulta privada, sin compromiso. Te respondemos en menos de 24
                  horas.
                </p>
              </div>
              <div className="bg-surface p-6 sm:p-8">
                <LeadForm />
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="border-t border-line">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <span className="text-lg font-semibold tracking-tight text-ink">
                MERIDIAN<span className="font-mono text-muted"> / arq</span>
              </span>
              <div className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-[11px] uppercase tracking-widest text-muted">
                <span>Miami</span>
                <span>Chicago</span>
                <span>Dallas</span>
                <span>Orlando</span>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                © 2026 — Mockup · datos ficticios
              </p>
            </div>
          </footer>

          <QuickViewModal property={quick} onClose={() => setQuick(null)} />
          <Lightbox
            images={lightbox?.images ?? null}
            alt={lightbox?.alt ?? ''}
            onClose={() => setLightbox(null)}
          />
          <Comparator />
        </div>
      )}
    </ThemeScope>
  );
}

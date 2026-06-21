import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Heart,
  Mail,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import type { Property } from '../../data/properties';
import { agents, processSteps, services } from '../../data/agents';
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
import { WhatsAppFab } from '../../components/shared/WhatsAppFab';

// Marcos tipo arco y sombra cálida — vocabulario retro años 70.
const arch = 'rounded-[2rem] rounded-t-[11rem]';
const archSm = 'rounded-[1.5rem] rounded-t-[5rem]';
const warm = 'shadow-[0_22px_55px_-24px_rgba(120,72,30,0.5)]';

const faqs = [
  {
    q: '¿Puedo comprar sin seguro social?',
    a: 'Sí. Trabajamos con prestamistas que aceptan ITIN. Reunimos los documentos contigo y encontramos el préstamo correcto para tu situación.',
  },
  {
    q: '¿Cuánto necesito de enganche?',
    a: 'Hay opciones desde 3% hasta 10%, y programas de ayuda para el primer comprador. Lo revisamos contigo sin costo.',
  },
  {
    q: '¿Me atienden en español?',
    a: 'Siempre. Todo el equipo es bilingüe y te explica cada paso sin tecnicismos ni letras chiquitas.',
  },
  {
    q: '¿Cobran por la asesoría?',
    a: 'No. Para ti es gratis. Nos paga la transacción al cerrar, igual que a cualquier agente.',
  },
];

/** Sol radiante decorativo (rayos retro). */
function Sunburst({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none rounded-full opacity-[0.18]', className)}
      style={{
        background:
          'repeating-conic-gradient(rgb(var(--c-accent)) 0deg 11deg, transparent 11deg 22deg)',
        WebkitMaskImage: 'radial-gradient(circle, #000 38%, transparent 70%)',
        maskImage: 'radial-gradient(circle, #000 38%, transparent 70%)',
      }}
    />
  );
}

const marqueeWords = ['Comprar', 'Vender', 'Rentar', 'Avalúo', 'Crédito ITIN'];

function Marquee() {
  const reduce = useReducedMotion();
  const items = Array.from({ length: 3 }).flatMap(() => marqueeWords);
  return (
    <div className="overflow-hidden bg-accent py-2.5 text-ink">
      <motion.div
        className="flex w-max items-center gap-6 whitespace-nowrap"
        animate={reduce ? undefined : { x: ['0%', '-33.33%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        {items.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-6 text-sm font-semibold uppercase tracking-[0.2em]"
          >
            {w} <span className="text-lg leading-none">❋</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Nav({ dark, toggleDark }: { dark: boolean; toggleDark: () => void }) {
  const scrolled = useScrolled(20);
  const { favorites } = useStore();
  return (
    <header
      className={cn(
        'sticky top-0 z-[800] transition-colors',
        scrolled ? 'bg-bg/90 shadow-sm backdrop-blur' : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Índice</span>
        </Link>
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-display text-xl font-semibold text-brand-fg">
            s
          </span>
          <span className="font-display text-2xl font-semibold tracking-tight text-ink">
            Solera
          </span>
        </a>
        <nav className="ml-6 hidden items-center gap-6 text-sm font-medium text-ink md:flex">
          <a href="#propiedades" className="hover:text-brand">Casas</a>
          <a href="#proceso" className="hover:text-brand">Proceso</a>
          <a href="#equipo" className="hover:text-brand">Equipo</a>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <DarkToggle dark={dark} onToggle={toggleDark} />
          <a
            href="#propiedades"
            aria-label={`Favoritos, ${favorites.length} guardadas`}
            className="relative grid h-10 w-10 place-items-center rounded-full ring-1 ring-line text-ink hover:bg-surface-2"
          >
            <Heart size={18} aria-hidden="true" />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-bold tabular-nums text-brand-fg">
                {favorites.length}
              </span>
            )}
          </a>
          <a
            href="#contacto"
            className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-fg transition hover:opacity-90 sm:inline-flex"
          >
            Hablemos
          </a>
        </div>
      </div>
    </header>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-[1.5rem] bg-surface ring-1 ring-line">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-display text-lg font-medium text-ink">{q}</span>
        <span
          className={cn(
            'grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors',
            open ? 'bg-brand text-brand-fg' : 'bg-accent/25 text-brand'
          )}
        >
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={cn('transition-transform', open && 'rotate-180')}
          />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 leading-relaxed text-muted">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function BoutiqueProposal() {
  const { filters, setFilters, results, hoveredId, setHoveredId } = useFilters();
  const [quick, setQuick] = useState<Property | null>(null);
  const reduce = useReducedMotion();

  return (
    <ThemeScope theme="boutique" defaultDark={false}>
      {({ dark, toggleDark }) => (
        <div id="top">
          <Marquee />
          <Nav dark={dark} toggleDark={toggleDark} />

          {/* HERO retro cálido */}
          <section className="relative overflow-hidden">
            <Sunburst className="absolute -right-32 -top-40 h-[34rem] w-[34rem]" />
            <div className="pointer-events-none absolute -left-24 top-48 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-accent/25 px-4 py-1.5 text-sm font-semibold text-brand">
                  🌅 Para la familia latina en USA
                </span>
                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 text-balance font-display text-[2.75rem] font-medium leading-[1.04] tracking-tight text-ink sm:text-6xl sm:leading-[1.02] lg:text-7xl"
                >
                  Tu hogar,
                  <br />
                  con <span className="italic text-brand">alma</span> y raíces.
                </motion.h1>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                  Compras con ITIN, en español y con enganche bajo. Te acompañamos
                  con calidez, como se hacía antes: de tú a tú, sin prisas.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#propiedades"
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-brand-fg transition hover:opacity-90"
                  >
                    Ver casas <ArrowRight size={18} aria-hidden="true" />
                  </a>
                  <a
                    href="#proceso"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-base font-semibold text-ink ring-1 ring-line transition hover:bg-surface-2"
                  >
                    Cómo funciona
                  </a>
                </div>
                <div className="mt-9 flex items-center gap-7">
                  {[
                    { to: 850, suffix: '+', label: 'Familias' },
                    { to: 12, suffix: '', label: 'Años' },
                    { to: 4.9, suffix: '★', label: 'Reseñas' },
                  ].map((s) => (
                    <div key={s.label}>
                      <p className="font-display text-3xl font-semibold tabular-nums text-ink">
                        <AnimatedCounter to={s.to} suffix={s.suffix} />
                      </p>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="relative mx-auto w-full max-w-sm"
              >
                <div className={cn('overflow-hidden bg-surface ring-1 ring-line', arch, warm)}>
                  <SmartImage
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=78"
                    alt="Familia frente a su nueva casa"
                    eager
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="absolute -left-4 bottom-10 flex items-center gap-2.5 rounded-full bg-surface px-4 py-2.5 shadow-card ring-1 ring-line">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/30 text-brand">
                    <Heart size={17} className="fill-current" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    98% recomienda
                  </span>
                </div>
              </motion.div>
            </div>
          </section>

          {/* BUSCADOR */}
          <section className="mx-auto -mt-2 max-w-5xl px-4 sm:px-6">
            <SearchBar
              filters={filters}
              onChange={setFilters}
              resultCount={results.length}
              variant="hero"
            />
          </section>

          {/* GARANTÍAS */}
          <section className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { t: 'Crédito ITIN', d: 'Sin seguro social' },
                { t: '100% Español', d: 'De principio a fin' },
                { t: 'Asesoría gratis', d: 'Cero costo para ti' },
              ].map((c) => (
                <div
                  key={c.t}
                  className="flex items-center gap-3 rounded-full bg-surface px-5 py-4 ring-1 ring-line"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent/25 text-brand">
                    <Check size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{c.t}</span>
                    <span className="text-sm text-muted">{c.d}</span>
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* PROPIEDADES */}
          <section id="propiedades" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <Reveal className="text-center">
              <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Casas con corazón
              </h2>
              <p className="mt-2 text-muted">Elegidas a mano, una por una.</p>
            </Reveal>
            <TypeTabs
              value={filters.types}
              onChange={(types) => setFilters({ ...filters, types })}
              className="mt-7 justify-center"
            />
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
              <p className="mt-8 text-center text-muted">
                No encontramos casas con esos filtros. Prueba con otros 🌻
              </p>
            )}
          </section>

          {/* MAPA */}
          <section className="bg-surface py-16">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
              <Reveal>
                <span className="text-sm font-semibold uppercase tracking-wider text-brand">
                  Dónde vivirás
                </span>
                <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  En el mapa
                </h2>
                <p className="mt-4 max-w-sm leading-relaxed text-muted">
                  Cada marca es una casa real del catálogo. Toca el precio para abrir
                  su ficha y conocerla por dentro.
                </p>
                <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent/25 px-4 py-2 text-sm font-semibold tabular-nums text-brand">
                  <MapPin size={15} aria-hidden="true" /> {results.length} ubicaciones
                </p>
              </Reveal>
              <div className={cn('h-[55vh] overflow-hidden bg-bg ring-1 ring-line', archSm, warm)}>
                <MapView
                  properties={results}
                  activeId={hoveredId}
                  onHover={setHoveredId}
                  onSelect={setQuick}
                  className="h-full min-h-[55vh]"
                />
              </div>
            </div>
          </section>

          {/* PROCESO */}
          <section id="proceso" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <Reveal className="text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand">
                Sin complicaciones
              </span>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Cómo trabajamos
              </h2>
            </Reveal>
            <div className="relative mt-14">
              <div className="absolute inset-x-0 top-8 hidden h-0.5 bg-line lg:block" />
              <div className="grid gap-10 lg:grid-cols-4">
                {processSteps.map((s, i) => (
                  <Reveal key={s.step} delay={i * 0.1} className="relative text-center">
                    <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent/30 font-display text-2xl font-semibold text-brand ring-8 ring-bg">
                      {s.step}
                    </div>
                    <h3 className="mt-5 font-display text-xl font-medium text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {s.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* EQUIPO — fotos en arco */}
          <section id="equipo" className="bg-surface py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <Reveal className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  Las personas detrás
                </h2>
                <p className="max-w-xs text-muted">
                  Gente real que te contesta el teléfono. Nada de call centers.
                </p>
              </Reveal>
              <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {agents.map((a, i) => (
                  <Reveal key={a.id} delay={i * 0.07} className="text-center">
                    <div className={cn('overflow-hidden bg-bg ring-1 ring-line', archSm)}>
                      <SmartImage
                        src={a.photo}
                        alt={a.name}
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </div>
                    <p className="mt-5 font-display text-xl font-medium text-ink">
                      {a.name}
                    </p>
                    <p className="text-sm font-medium text-brand">{a.specialty}</p>
                    <div className="mt-3 flex items-center justify-center gap-4 text-sm text-muted">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Star size={14} className="fill-accent text-accent" aria-hidden="true" />
                        {a.rating}
                      </span>
                      <a
                        href="#contacto"
                        className="inline-flex items-center gap-1 font-medium text-ink hover:text-brand"
                      >
                        <Phone size={14} aria-hidden="true" /> Llamar
                      </a>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* SERVICIOS + HIPOTECA */}
          <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  En qué te ayudamos
                </h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {services.map((s, i) => (
                    <div
                      key={s.key}
                      className="rounded-[1.5rem] bg-surface p-6 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-card"
                    >
                      <span className="inline-grid h-12 w-12 place-items-center rounded-full bg-accent/25 text-2xl">
                        {['🔑', '🏷️', '📋', '📐'][i]}
                      </span>
                      <h3 className="mt-4 font-display text-lg font-medium text-ink">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{s.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  ¿Cuánto al mes?
                </h2>
                <p className="mt-4 max-w-md text-muted">
                  Juega con los números y planea con tranquilidad, desde el primer
                  café.
                </p>
                <div className="mt-8 rounded-[2rem] bg-accent/15 p-5 ring-1 ring-line sm:p-6">
                  <MortgageCalc initialPrice={342_000} compact />
                </div>
              </div>
            </div>
          </section>

          {/* CITA DEL FUNDADOR */}
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
            <div className="relative overflow-hidden rounded-[2rem] bg-brand p-8 text-brand-fg sm:p-12">
              <Sunburst className="absolute -right-20 -top-24 h-80 w-80 opacity-[0.22]" />
              <p className="relative max-w-3xl font-display text-2xl font-medium leading-snug sm:text-3xl">
                “Mis papás tardaron 15 años en comprar casa porque nadie les
                explicó. Fundé Solera para que a ti no te pase: aquí eres familia.”
              </p>
              <p className="relative mt-6 text-lg font-semibold">
                — Diego Herrera, fundador
              </p>
            </div>
          </section>

          {/* TESTIMONIOS */}
          <section className="bg-surface py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <Reveal className="mb-8 text-center">
                <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  Historias felices
                </h2>
                <div className="mt-4 inline-flex items-center gap-3 rounded-full bg-bg px-5 py-2.5 ring-1 ring-line">
                  <span className="text-xl font-bold tabular-nums text-ink">4.9</span>
                  <span className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={16} className="fill-accent text-accent" aria-hidden="true" />
                    ))}
                  </span>
                  <span className="text-sm text-muted">+320 reseñas en Google</span>
                </div>
              </Reveal>
              <TestimonialsCarousel />
            </div>
          </section>

          {/* FAQ */}
          <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
            <Reveal className="mb-8 text-center">
              <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Preguntas frecuentes
              </h2>
            </Reveal>
            <div className="space-y-4">
              {faqs.map((f) => (
                <FaqItem key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </section>

          {/* CONTACTO */}
          <section id="contacto" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="grid gap-10 rounded-[2rem] bg-surface p-8 ring-1 ring-line sm:p-12 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  Tomemos un café ☕
                </h2>
                <p className="mt-4 max-w-md text-muted">
                  Cuéntanos qué buscas y te contactamos sin compromiso. Estamos para
                  ayudarte de verdad.
                </p>
                <ul className="mt-8 space-y-3">
                  {[
                    { Icon: Phone, t: '+1 (305) 555-0142' },
                    { Icon: Mail, t: 'hola@solera.casa' },
                    { Icon: MapPin, t: '550 Biscayne Blvd, Miami, FL' },
                  ].map(({ Icon, t }) => (
                    <li key={t} className="flex items-center gap-3 text-ink">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/25 text-brand">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[1.5rem] bg-bg p-6 ring-1 ring-line">
                <LeadForm />
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="bg-surface">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-12 text-center sm:px-6">
              <span className="flex items-center gap-2.5 font-display text-2xl font-semibold text-ink">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-display text-xl text-brand-fg">
                  s
                </span>
                Solera
              </span>
              <p className="max-w-sm text-muted">
                Tu inmobiliaria de confianza para la familia latina en Estados
                Unidos.
              </p>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
              >
                Volver arriba <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <p className="mt-2 text-xs text-muted">
                © 2026 Solera · Mockup de demostración · datos ficticios
              </p>
            </div>
          </footer>

          <QuickViewModal property={quick} onClose={() => setQuick(null)} />
          <Comparator />
          <WhatsAppFab />
        </div>
      )}
    </ThemeScope>
  );
}

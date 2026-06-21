import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Code2, Sparkles } from 'lucide-react';
import { themeMeta, themeStyle, type ThemeName } from '../lib/theme';
import { cn } from '../lib/cn';

const order: ThemeName[] = ['portal', 'lujo', 'boutique', 'aurora'];

const previews: Record<ThemeName, { n: string; desc: string; tags: string[] }> = {
  portal: {
    n: '01',
    desc: 'Portal de búsqueda estilo Idealista / Zillow. Vista lista + mapa sincronizada, denso y eficiente.',
    tags: ['Lista + Mapa', 'Búsqueda potente', 'Azul confianza'],
  },
  lujo: {
    n: '02',
    desc: 'Estudio arquitectónico: cuadrícula estricta, hairlines, numerales y etiquetas monoespaciadas. Índice maestro-detalle y mapa de ubicaciones.',
    tags: ['Monocromo', 'Índice + mapa', 'Mono'],
  },
  boutique: {
    n: '03',
    desc: 'Retro cálido años 70: mostaza, terracota y crema, formas orgánicas, marcos tipo arco y tipografía soft-serif. Acogedor y con carácter.',
    tags: ['Retro 70s', 'Arcos', 'Cálido'],
  },
  aurora: {
    n: '04',
    desc: 'App vibrante y glassmorphism: malla de gradientes violeta/cian, tarjetas con blur, brillos de color y micro-animaciones. Fresco y mobile-first.',
    tags: ['Glass', 'Gradientes', 'Mobile-first'],
  },
};

function MiniSwatch({ theme }: { theme: ThemeName }) {
  const s = themeStyle(theme, theme === 'lujo') as Record<string, string>;
  const dot = (v: string) => ({ background: `rgb(${v})` });
  return (
    <div className="flex gap-1.5">
      {[s['--c-brand'], s['--c-accent'], s['--c-bg']].map((c, i) => (
        <span
          key={i}
          className="h-5 w-5 rounded-full ring-1 ring-black/10"
          style={dot(c)}
        />
      ))}
    </div>
  );
}

export function Index() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* fondo decorativo */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-rose-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <header className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-slate-300"
          >
            <Sparkles size={15} className="text-amber-400" />
            Bienes raíces para la comunidad hispana en EE.UU. 🇺🇸
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Cuatro propuestas de landing para tu inmobiliaria
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-xl text-pretty text-lg text-slate-400"
          >
            Cuatro direcciones de diseño para ayudar a familias latinas a comprar
            casa en EE.UU. (con ITIN, en español). Las cuatro navegables e
            interactivas — elige la que mejor representa tu marca.
          </motion.p>
        </header>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {order.map((theme, i) => {
            const meta = themeMeta[theme];
            const p = previews[theme];
            return (
              <motion.div
                key={theme}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
              >
                <Link
                  to={meta.route}
                  className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-5xl font-black text-white/10"
                      style={{ fontFamily: "'Fraunces', serif" }}
                    >
                      {p.n}
                    </span>
                    <MiniSwatch theme={theme} />
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-white">
                    {meta.label}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                    {p.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-slate-300 ring-1 ring-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span
                    className={cn(
                      'mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white',
                      'transition group-hover:gap-3'
                    )}
                  >
                    Ver propuesta <ArrowRight size={16} />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <footer className="mt-16 flex flex-col items-center gap-3 text-center text-sm text-slate-500">
          <span className="inline-flex items-center gap-2">
            <Building2 size={16} /> Proyecto de demostración · datos ficticios
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-600">
            <Code2 size={14} /> Vite + React + TS · Tailwind · Framer Motion ·
            Leaflet
          </span>
        </footer>
      </div>
    </div>
  );
}

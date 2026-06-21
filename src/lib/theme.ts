import type { CSSProperties } from 'react';

export type ThemeName = 'portal' | 'lujo' | 'boutique' | 'aurora';

/**
 * Cada tema define el set de CSS vars que consumen los tokens de Tailwind
 * (ver tailwind.config.js). Los colores van como tripletas "R G B" para
 * permitir opacidades con la sintaxis <alpha-value>.
 */
type ThemeVars = Record<string, string>;

const portal: ThemeVars = {
  '--c-brand': '29 78 216', // azul confianza
  '--c-brand-fg': '255 255 255',
  '--c-accent': '5 150 105', // verde
  '--c-bg': '247 249 252',
  '--c-surface': '255 255 255',
  '--c-surface-2': '241 245 249',
  '--c-ink': '15 23 42',
  '--c-muted': '100 116 139',
  '--c-line': '226 232 240',
  '--r-base': '0.6rem',
  '--r-lg': '0.9rem',
  '--font-sans': "'Inter', ui-sans-serif, system-ui, sans-serif",
  '--font-display': "'Inter', ui-sans-serif, system-ui, sans-serif",
};

const portalDark: ThemeVars = {
  ...portal,
  '--c-bg': '9 14 26',
  '--c-surface': '17 24 39',
  '--c-surface-2': '30 41 59',
  '--c-ink': '241 245 249',
  '--c-muted': '148 163 184',
  '--c-line': '51 65 85',
  '--c-brand': '59 130 246',
};

// LUJO — dirección "estudio arquitectónico": casi monocromo, hairlines,
// numerales grandes, etiquetas mono. El color lo pone la fotografía.
const lujo: ThemeVars = {
  '--c-brand': '232 229 222', // hueso (botones invertidos, blanco sobre negro)
  '--c-brand-fg': '18 18 20',
  '--c-accent': '184 122 88', // arcilla, uso muy puntual
  '--c-bg': '17 17 19', // negro neutro
  '--c-surface': '24 24 27',
  '--c-surface-2': '33 33 37',
  '--c-ink': '237 235 230',
  '--c-muted': '142 139 132',
  '--c-line': '46 46 51', // hairlines
  '--r-base': '0rem', // bordes rectos = precisión arquitectónica
  '--r-lg': '0rem',
  '--font-sans': "'Inter', ui-sans-serif, system-ui, sans-serif",
  '--font-display': "'Space Grotesk', 'Inter', sans-serif",
  '--font-mono': "'IBM Plex Mono', ui-monospace, monospace",
};

const lujoLight: ThemeVars = {
  ...lujo,
  '--c-brand': '24 24 27', // negro (botones negro sobre blanco)
  '--c-brand-fg': '250 250 248',
  '--c-accent': '168 108 78',
  '--c-bg': '247 246 243', // blanco galería
  '--c-surface': '255 255 255',
  '--c-surface-2': '240 238 233',
  '--c-ink': '24 24 27',
  '--c-muted': '116 112 106',
  '--c-line': '224 221 214',
};

// BOUTIQUE — dirección "retro cálido años 70": mostaza + terracota + crema,
// formas orgánicas, marcos tipo arco, tipografía soft-serif (Fraunces).
const boutique: ThemeVars = {
  '--c-brand': '194 88 42', // terracota / naranja quemado
  '--c-brand-fg': '253 245 233', // crema
  '--c-accent': '214 160 46', // mostaza / oro
  '--c-bg': '244 235 219', // crema cálida
  '--c-surface': '252 246 235',
  '--c-surface-2': '237 223 200',
  '--c-ink': '58 42 30', // marrón cálido oscuro
  '--c-muted': '124 100 78',
  '--c-line': '220 200 170',
  '--r-base': '1.25rem', // muy redondeado = orgánico
  '--r-lg': '2rem',
  '--font-sans': "'Inter', ui-sans-serif, system-ui, sans-serif",
  '--font-display': "'Fraunces', 'Playfair Display', serif",
};

const boutiqueDark: ThemeVars = {
  ...boutique,
  '--c-bg': '38 28 20',
  '--c-surface': '48 36 26',
  '--c-surface-2': '60 45 32',
  '--c-ink': '244 232 214',
  '--c-muted': '188 166 140',
  '--c-line': '76 58 42',
  '--c-brand': '214 110 60',
  '--c-accent': '224 176 70',
};

// AURORA — dirección "app vibrante / glass": malla de gradientes violeta/cian,
// tarjetas glassmorphism con blur, bordes muy redondeados, brillos de color.
const aurora: ThemeVars = {
  '--c-brand': '124 58 237', // violeta
  '--c-brand-fg': '255 255 255',
  '--c-accent': '6 182 212', // cian
  '--c-bg': '247 246 255', // lavanda muy clara
  '--c-surface': '255 255 255',
  '--c-surface-2': '243 240 253',
  '--c-ink': '24 18 46', // índigo profundo
  '--c-muted': '108 99 132',
  '--c-line': '228 224 245',
  '--r-base': '1rem',
  '--r-lg': '1.75rem',
  '--font-sans': "'Inter', ui-sans-serif, system-ui, sans-serif",
  '--font-display': "'Space Grotesk', 'Inter', sans-serif",
};

const auroraDark: ThemeVars = {
  ...aurora,
  '--c-bg': '13 10 28', // casi negro violáceo
  '--c-surface': '24 20 46',
  '--c-surface-2': '34 28 62',
  '--c-ink': '244 242 255',
  '--c-muted': '167 158 196',
  '--c-line': '52 44 86',
  '--c-brand': '139 92 246',
  '--c-accent': '34 211 238',
};

export const themes: Record<
  ThemeName,
  { light: ThemeVars; dark: ThemeVars }
> = {
  portal: { light: portal, dark: portalDark },
  lujo: { light: lujoLight, dark: lujo }, // lujo es oscuro "por defecto"
  boutique: { light: boutique, dark: boutiqueDark },
  aurora: { light: aurora, dark: auroraDark },
};

export function themeStyle(name: ThemeName, dark: boolean): CSSProperties {
  return (dark ? themes[name].dark : themes[name].light) as CSSProperties;
}

export const themeMeta: Record<
  ThemeName,
  { label: string; tagline: string; route: string; defaultDark: boolean }
> = {
  portal: {
    label: 'Portal de búsqueda',
    tagline: 'Encuentra tu hogar en segundos',
    route: '/propuesta-1',
    defaultDark: false,
  },
  lujo: {
    label: 'Estudio arquitectónico',
    tagline: 'Residencias, con precisión',
    route: '/propuesta-2',
    defaultDark: true,
  },
  boutique: {
    label: 'Retro cálido',
    tagline: 'Tu hogar, con alma',
    route: '/propuesta-3',
    defaultDark: false,
  },
  aurora: {
    label: 'App vibrante',
    tagline: 'Tu casa, a un toque',
    route: '/propuesta-4',
    defaultDark: false,
  },
};

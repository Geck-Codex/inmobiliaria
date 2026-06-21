/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // Tokens semánticos: cada propuesta define sus propias CSS vars en su root.
      // Así los componentes compartidos (SearchBar, PropertyCard, etc.) adoptan
      // automáticamente la paleta de la propuesta en la que se renderizan.
      colors: {
        brand: 'rgb(var(--c-brand) / <alpha-value>)',
        'brand-fg': 'rgb(var(--c-brand-fg) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--c-surface-2) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
      },
      borderRadius: {
        theme: 'var(--r-base)',
        'theme-lg': 'var(--r-lg)',
      },
      fontFamily: {
        // Cada propuesta sobreescribe --font-sans / --font-display en su root.
        sans: 'var(--font-sans, ui-sans-serif, system-ui, sans-serif)',
        display: 'var(--font-display, ui-sans-serif, system-ui, sans-serif)',
        mono: 'var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace)',
      },
      boxShadow: {
        card: '0 1px 2px rgb(0 0 0 / 0.04), 0 8px 24px -8px rgb(0 0 0 / 0.12)',
        float: '0 12px 40px -12px rgb(0 0 0 / 0.25)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};

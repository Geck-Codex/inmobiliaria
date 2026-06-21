import { useEffect, type ReactNode } from 'react';
import { Moon, Sun } from 'lucide-react';
import { themeStyle, type ThemeName } from '../../lib/theme';
import { useDarkMode } from '../../lib/useDarkMode';
import { cn } from '../../lib/cn';

interface Props {
  theme: ThemeName;
  defaultDark: boolean;
  children: (ctx: { dark: boolean; toggleDark: () => void }) => ReactNode;
}

/**
 * Aplica las CSS vars del tema sobre un contenedor y gestiona el modo oscuro
 * local de la propuesta. Expone el estado a los hijos vía render-prop.
 */
export function ThemeScope({ theme, defaultDark, children }: Props) {
  const { dark, toggle } = useDarkMode(defaultDark);

  // Mantiene el <body> en sincronía para que portales (modales) hereden tema.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    const style = themeStyle(theme, dark) as Record<string, string>;
    for (const [k, v] of Object.entries(style)) {
      document.documentElement.style.setProperty(k, v);
    }
    return () => {
      for (const k of Object.keys(style)) {
        document.documentElement.style.removeProperty(k);
      }
      document.documentElement.classList.remove('dark');
    };
  }, [theme, dark]);

  return (
    <div
      className={cn('min-h-screen bg-bg text-ink', dark && 'dark')}
      style={themeStyle(theme, dark)}
    >
      {children({ dark, toggleDark: toggle })}
    </div>
  );
}

/** Botón reutilizable de modo claro/oscuro. */
export function DarkToggle({
  dark,
  onToggle,
  className,
}: {
  dark: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Activar modo claro' : 'Activar modo oscuro'}
      className={cn(
        'grid h-9 w-9 place-items-center rounded-full ring-1 ring-line text-ink transition hover:bg-surface-2',
        className
      )}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

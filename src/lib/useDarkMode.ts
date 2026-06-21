import { useCallback, useState } from 'react';

/**
 * Estado de modo oscuro local por propuesta (no global, para que cada
 * propuesta pueda arrancar en su modo "natural"). Cada propuesta es una ruta
 * propia que se monta de cero, por lo que `initial` se respeta al entrar.
 */
export function useDarkMode(initial: boolean) {
  const [dark, setDark] = useState(initial);
  const toggle = useCallback(() => setDark((d) => !d), []);
  return { dark, toggle, setDark };
}

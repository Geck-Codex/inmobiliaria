import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const FAV_KEY = 'inmo:favorites';
const CMP_KEY = 'inmo:compare';
const MAX_COMPARE = 3;

function load(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function save(key: string, value: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignora cuota / modo privado */
  }
}

interface StoreValue {
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  compare: string[];
  isComparing: (id: string) => boolean;
  toggleCompare: (id: string) => boolean; // devuelve false si está lleno
  clearCompare: () => void;
  maxCompare: number;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => load(FAV_KEY));
  const [compare, setCompare] = useState<string[]>(() => load(CMP_KEY));

  useEffect(() => save(FAV_KEY, favorites), [favorites]);
  useEffect(() => save(CMP_KEY, compare), [compare]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const toggleCompare = useCallback((id: string) => {
    let ok = true;
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_COMPARE) {
        ok = false;
        return prev;
      }
      return [...prev, id];
    });
    return ok;
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      favorites,
      isFavorite: (id) => favorites.includes(id),
      toggleFavorite,
      compare,
      isComparing: (id) => compare.includes(id),
      toggleCompare,
      clearCompare: () => setCompare([]),
      maxCompare: MAX_COMPARE,
    }),
    [favorites, compare, toggleFavorite, toggleCompare]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore debe usarse dentro de <StoreProvider>');
  return ctx;
}

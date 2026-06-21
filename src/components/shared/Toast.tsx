import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, Info, Scale } from 'lucide-react';

type ToastKind = 'fav' | 'compare' | 'info' | 'success';

interface ToastItem {
  id: number;
  message: string;
  kind: ToastKind;
}

const ToastContext = createContext<(message: string, kind?: ToastKind) => void>(
  () => {}
);

const icons: Record<ToastKind, ReactNode> = {
  fav: <Heart size={16} className="fill-rose-500 text-rose-500" />,
  compare: <Scale size={16} className="text-brand" />,
  success: <Check size={16} className="text-emerald-500" />,
  info: <Info size={16} className="text-brand" />,
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const push = useCallback((message: string, kind: ToastKind = 'info') => {
    const id = ++idRef.current;
    setItems((prev) => [...prev.slice(-2), { id, message, kind }]);
    setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-4 left-1/2 z-[1200] flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-6">
        <AnimatePresence>
          {items.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', damping: 24, stiffness: 380 }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/10 bg-slate-900/95 px-4 py-2.5 text-sm font-medium text-white shadow-float backdrop-blur"
            >
              {icons[t.kind]}
              {t.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  return useContext(ToastContext);
}

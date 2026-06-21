import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Cursor personalizado estilo editorial/lujo. Un anillo que sigue al puntero y
 * crece (mostrando "Ver") sobre elementos con [data-cursor="view"].
 * Solo se activa en dispositivos con puntero fino (desktop).
 */
export function CustomCursor() {
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches
  );
  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 30, stiffness: 400, mass: 0.4 });
  const sy = useSpring(y, { damping: 30, stiffness: 400, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const el = (e.target as HTMLElement)?.closest('[data-cursor="view"]');
      setActive(!!el);
    };
    const leave = () => setHidden(true);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, [x, y, enabled]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1500] grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[10px] font-semibold uppercase tracking-widest text-black mix-blend-difference"
      style={{ x: sx, y: sy }}
      animate={{
        width: active ? 76 : 14,
        height: active ? 76 : 14,
        backgroundColor: active ? 'rgb(255 255 255)' : 'rgb(255 255 255)',
        opacity: hidden ? 0 : 1,
      }}
      transition={{ type: 'spring', damping: 22, stiffness: 350 }}
    >
      {active ? 'Ver' : ''}
    </motion.div>
  );
}

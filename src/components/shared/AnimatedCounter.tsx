import {
  animate,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { formatNumber } from '../../lib/format';

interface Props {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

/** Cuenta de 0 → `to` cuando entra en viewport. */
export function AnimatedCounter({
  to,
  suffix = '',
  prefix = '',
  duration = 1.6,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      // Sin animación: muestra el valor final de inmediato.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref}>
      {prefix}
      {formatNumber(value)}
      {suffix}
    </span>
  );
}

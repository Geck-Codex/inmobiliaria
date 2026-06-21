import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

/**
 * Botón flotante de WhatsApp con burbuja de bienvenida (firma de agencias
 * cercanas / orientadas a la comunidad). Abre wa.me con mensaje pre-llenado.
 */
export function WhatsAppFab({
  phone = '13055550142',
  message = 'Hola 👋, vi su sitio y me gustaría información sobre una propiedad.',
}: {
  phone?: string;
  message?: string;
}) {
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBubble(true), 2600);
    return () => clearTimeout(t);
  }, []);

  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-5 right-5 z-[850] flex flex-col items-end gap-3">
      <AnimatePresence>
        {bubble && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative max-w-[230px] rounded-2xl rounded-br-sm bg-surface px-4 py-3 text-sm text-ink shadow-float ring-1 ring-line"
          >
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setBubble(false)}
              className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-ink text-bg"
            >
              <X size={11} />
            </button>
            <strong className="block">¿Hablamos? 🇲🇽🇺🇸</strong>
            Te respondemos en español por WhatsApp.
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-float transition hover:scale-105"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 group-hover:opacity-0" />
        <MessageCircle size={26} className="fill-white" />
      </a>
    </div>
  );
}

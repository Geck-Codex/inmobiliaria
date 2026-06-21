import { useState, type FormEvent } from 'react';
import { Check, Loader2, Send } from 'lucide-react';
import { cn } from '../../lib/cn';

interface Props {
  compact?: boolean;
  context?: string; // ej. título de propiedad
  className?: string;
}

interface Errors {
  name?: string;
  phone?: string;
  message?: string;
}

function validate(name: string, phone: string, message: string): Errors {
  const e: Errors = {};
  if (name.trim().length < 2) e.name = 'Ingresa tu nombre';
  // 10 dígitos MX, permite espacios/guiones
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) e.phone = 'Teléfono de 10 dígitos';
  if (message.trim().length < 5) e.message = 'Cuéntanos un poco más';
  return e;
}

export function LeadForm({ compact, context, className }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(
    context ? `Me interesa: ${context}` : ''
  );
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const errs = validate(name, phone, message);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus('sending');
    // Simula envío (sin backend).
    setTimeout(() => setStatus('sent'), 900);
  };

  if (status === 'sent') {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center gap-3 rounded-theme bg-accent/10 p-8 text-center ring-1 ring-accent/30',
          className
        )}
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-white">
          <Check size={26} />
        </span>
        <p className="text-lg font-bold text-ink">¡Mensaje enviado!</p>
        <p className="text-sm text-muted">
          Un asesor te contactará muy pronto. Gracias por tu interés.
        </p>
      </div>
    );
  }

  const fieldCls = (err?: string) =>
    cn(
      'w-full rounded-theme border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:ring-2 focus:ring-brand/40',
      err && touched ? 'border-rose-400' : 'border-line focus:border-brand'
    );

  return (
    <form onSubmit={submit} noValidate className={cn('space-y-3', className)}>
      <div className={cn('grid gap-3', !compact && 'sm:grid-cols-2')}>
        <div>
          <label htmlFor="lead-name" className="sr-only">
            Nombre
          </label>
          <input
            id="lead-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            className={fieldCls(errors.name)}
            aria-invalid={!!(errors.name && touched)}
          />
          {errors.name && touched && (
            <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
          )}
        </div>
        <div>
          <label htmlFor="lead-phone" className="sr-only">
            Teléfono
          </label>
          <input
            id="lead-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Teléfono (10 dígitos)"
            inputMode="tel"
            className={fieldCls(errors.phone)}
            aria-invalid={!!(errors.phone && touched)}
          />
          {errors.phone && touched && (
            <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>
          )}
        </div>
      </div>
      <div>
        <label htmlFor="lead-msg" className="sr-only">
          Mensaje
        </label>
        <textarea
          id="lead-msg"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="¿En qué podemos ayudarte?"
          rows={compact ? 2 : 3}
          className={cn(fieldCls(errors.message), 'resize-none')}
          aria-invalid={!!(errors.message && touched)}
        />
        {errors.message && touched && (
          <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-theme bg-brand px-5 py-3 font-semibold text-brand-fg transition hover:opacity-90 disabled:opacity-70"
      >
        {status === 'sending' ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Enviando…
          </>
        ) : (
          <>
            <Send size={17} /> Solicitar información
          </>
        )}
      </button>
      <p className="text-center text-[11px] text-muted">
        Al enviar aceptas ser contactado. No compartimos tus datos.
      </p>
    </form>
  );
}

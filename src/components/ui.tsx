'use client';

import { useEffect, useRef } from 'react';
import { whatsappLink, defaultMessage } from '@/lib/site';
import { track } from '@/lib/track';

export function WhatsIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.04 3C9.02 3 3.3 8.71 3.3 15.73c0 2.24.59 4.43 1.7 6.36L3.2 28.8l6.88-1.8a12.7 12.7 0 0 0 5.96 1.52h.01c7.02 0 12.74-5.71 12.74-12.73C28.79 8.71 23.07 3 16.04 3Zm0 23.36h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.08 1.07 1.09-3.98-.25-.41a10.56 10.56 0 0 1-1.62-5.6c0-5.84 4.75-10.6 10.6-10.6 2.83 0 5.49 1.1 7.49 3.11a10.52 10.52 0 0 1 3.1 7.5c0 5.84-4.76 10.6-10.53 10.6Zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.56-1.58-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsLink({
  message = defaultMessage,
  source,
  product,
  className = 'btn-whats',
  children,
  ariaLabel,
}: {
  message?: string;
  source: string;
  product?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={() => track('whatsapp_click', { source, product })}
    >
      {children}
    </a>
  );
}

/** Revela os filhos com animação suave quando entram na tela. */
export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'li' | 'article';
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`reveal ${className}`} style={{ ['--d' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function FirmnessMeter({ value, label, dark = false }: { value: number; label: string; dark?: boolean }) {
  const pct = ((value - 1) / 4) * 100;
  return (
    <div>
      <div className={`mb-2 flex items-center justify-between text-[0.7rem] font-medium uppercase tracking-[0.14em] ${dark ? 'text-white/60' : 'text-ink-mute'}`}>
        <span>Macio</span>
        <span>Firme</span>
      </div>
      <div className={`relative h-1.5 rounded-full ${dark ? 'bg-white/15' : 'bg-sand-200'}`}>
        <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-200 to-brand" style={{ width: `${pct}%` }} />
        <div
          className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-brand shadow"
          style={{ left: `${pct}%` }}
        />
      </div>
      <p className={`mt-2 text-sm font-medium ${dark ? 'text-white' : 'text-ink'}`}>{label}</p>
    </div>
  );
}

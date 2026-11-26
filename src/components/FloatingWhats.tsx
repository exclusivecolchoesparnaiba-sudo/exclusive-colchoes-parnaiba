'use client';

import { useEffect, useState } from 'react';
import { WhatsIcon, WhatsLink } from './ui';

export function FloatingWhats() {
  const [show, setShow] = useState(false);
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > 520);
    on();
    window.addEventListener('scroll', on, { passive: true });
    const t = setTimeout(() => setBubble(true), 9000);
    const t2 = setTimeout(() => setBubble(false), 19000);
    return () => {
      window.removeEventListener('scroll', on);
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);

  return (
    <>
      {/* Desktop: botão flutuante */}
      <div
        className={`fixed bottom-6 right-6 z-40 hidden items-center gap-3 transition-all duration-500 md:flex ${
          show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <div
          className={`rounded-2xl rounded-br-md bg-white px-4 py-3 text-sm shadow-lift transition-all duration-500 ${
            bubble ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-3 opacity-0'
          }`}
        >
          <p className="font-semibold text-ink">Precisa de ajuda para escolher?</p>
          <p className="text-ink-mute">Fale com a gente agora 👋</p>
        </div>
        <WhatsLink
          source="flutuante"
          ariaLabel="Falar no WhatsApp"
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-whats text-white shadow-glow transition hover:scale-105"
        >
          <span className="absolute inset-0 animate-ping2 rounded-full bg-whats" />
          <WhatsIcon className="relative h-8 w-8" />
        </WhatsLink>
      </div>

      {/* Mobile: botão fixo flutuante, afastado da borda da tela */}
      <div
        className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] transition-all duration-500 md:hidden ${
          show ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}
      >
        <WhatsLink source="barra-mobile" className="btn-whats pointer-events-auto w-full !shadow-lift">
          <WhatsIcon />
          Falar no WhatsApp
        </WhatsLink>
      </div>
    </>
  );
}

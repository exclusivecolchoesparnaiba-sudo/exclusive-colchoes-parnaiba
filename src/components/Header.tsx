'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { WhatsIcon, WhatsLink } from './ui';

const nav = [
  { href: '#colchoes', label: 'Colchões' },
  { href: '#ideal', label: 'Colchão ideal' },
  { href: '#diferenciais', label: 'Por que a Exclusive' },
  { href: '#loja', label: 'A loja' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'border-b border-ink/[0.06] bg-sand-50/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container flex h-[72px] items-center justify-between gap-6">
        <a href="#topo" className="shrink-0 text-brand" aria-label="Exclusive Colchões Ortobom – início" onClick={() => setOpen(false)}>
          <Logo className="h-11 w-auto md:h-12" />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-4 py-2 text-[0.9rem] font-medium text-ink-soft transition hover:bg-ink/[0.04] hover:text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsLink source="header" className="btn-whats hidden !min-h-[44px] !px-5 !text-sm sm:inline-flex">
            <WhatsIcon className="h-[18px] w-[18px]" />
            Falar no WhatsApp
          </WhatsLink>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-ink lg:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        className={`overflow-hidden transition-[max-height,opacity] duration-500 lg:hidden ${open ? 'max-h-[100svh] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <nav className="container flex h-[calc(100svh-72px)] flex-col pb-8 pt-4" aria-label="Menu móvel">
          {nav.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-ink/[0.07] py-5 font-serif text-[2rem] leading-none text-ink"
            >
              {n.label}
              <span className="font-sans text-xs text-ink-mute">0{i + 1}</span>
            </a>
          ))}
          <div className="mt-auto">
            <WhatsLink source="menu-mobile" className="btn-whats w-full">
              <WhatsIcon />
              Falar com nossa equipe
            </WhatsLink>
          </div>
        </nav>
      </div>
    </header>
  );
}

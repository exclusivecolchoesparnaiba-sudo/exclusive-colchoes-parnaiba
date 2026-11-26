'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Campaign } from '@/lib/campaign';
import { asset, defaultMessage, whatsappLink } from '@/lib/site';
import { track } from '@/lib/track';

const themes = {
  escuro: {
    box: 'bg-ink text-white',
    selo: 'border-gold/50 text-gold-light',
    destaque: 'bg-gradient-to-r from-[#F3DDAE] via-gold-light to-gold bg-clip-text text-transparent',
    sub: 'text-white/70',
    btn: 'bg-gradient-to-r from-[#E9CF98] to-gold text-ink hover:brightness-105',
    glow: 'bg-gold/25',
    count: 'bg-white/[0.07] text-white',
  },
  azul: {
    box: 'bg-brand text-white',
    selo: 'border-white/40 text-white',
    destaque: 'text-white',
    sub: 'text-white/75',
    btn: 'bg-white text-ink hover:bg-sand-100',
    glow: 'bg-white/15',
    count: 'bg-white/10 text-white',
  },
  claro: {
    box: 'bg-sand-100 text-ink border border-ink/[0.06]',
    selo: 'border-brand/30 text-brand',
    destaque: 'text-brand',
    sub: 'text-ink-soft',
    btn: 'bg-ink text-white hover:bg-brand',
    glow: 'bg-brand/10',
    count: 'bg-white text-ink',
  },
} as const;

function useCountdown(end: string | null) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!end) return;
    const target = new Date(end).getTime();
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [end]);
  if (left === null) return null;
  const s = Math.floor(left / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export function CampaignBanner({ campaign: c }: { campaign: Campaign }) {
  const message = c.mensagem_whatsapp || defaultMessage;
  const onClick = () => track('whatsapp_click', { source: 'banner', product: c.campanha.slice(0, 80) });
  const count = useCountdown(c.mostrar_contagem ? c.fim : null);

  if (c.modo === 'imagem') {
    const desktop = c.imagem_desktop_url || c.imagem_mobile_url!;
    const mobile = c.imagem_mobile_url || desktop;
    return (
      <div className="container pt-4 md:pt-6">
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          aria-label={`${c.texto_alternativo || c.campanha} – falar no WhatsApp`}
          className="group block overflow-hidden rounded-3xl shadow-soft md:rounded-[2rem]"
        >
          <picture>
            <source media="(max-width: 767px)" srcSet={mobile} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={desktop}
              alt={c.texto_alternativo || c.campanha}
              className="aspect-square w-full object-cover transition duration-700 group-hover:scale-[1.015] md:aspect-[16/5]"
              fetchPriority="high"
            />
          </picture>
        </a>
      </div>
    );
  }

  const t = themes[c.tema] ?? themes.escuro;
  return (
    <div className="container flex h-full flex-col pt-4 md:pt-6">
      <section
        aria-label={c.texto_alternativo || c.campanha}
        className={`relative flex flex-1 flex-col justify-center overflow-hidden rounded-3xl md:rounded-[2rem] ${t.box}`}
      >
        <div aria-hidden className={`pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full blur-3xl ${t.glow}`} />
        <div aria-hidden className={`pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full blur-3xl ${t.glow}`} />

        {c.tema !== 'claro' && (
          <div
            aria-hidden
            className="absolute inset-y-0 right-0 hidden w-[52%] md:block"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 55%)',
              maskImage: 'linear-gradient(to right, transparent 0%, #000 55%)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset('site/quarto-sleep.webp')} alt="" className="h-full w-full object-cover" />
            <div className={`absolute inset-0 ${c.tema === 'azul' ? 'bg-brand/35' : 'bg-ink/35'}`} />
          </div>
        )}

        <div className="relative flex flex-col gap-6 px-6 py-8 sm:px-10 md:max-w-[62%] md:py-11 lg:px-14">
          {c.selo && (
            <span className={`self-start rounded-full border px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] ${t.selo}`}>
              {c.selo}
            </span>
          )}
          <div>
            {c.titulo && <p className="font-serif text-[1.9rem] italic leading-none sm:text-4xl md:text-[2.6rem]">{c.titulo}</p>}
            {c.destaque && (
              <p className={`mt-1 text-[2.9rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl md:text-[4.4rem] ${t.destaque}`}>
                {c.destaque}
              </p>
            )}
            {c.subtitulo && <p className={`mt-4 max-w-lg text-[0.95rem] leading-relaxed sm:text-base ${t.sub}`}>{c.subtitulo}</p>}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClick}
              className={`btn group shrink-0 ${t.btn}`}
            >
              {c.botao_texto || 'Quero aproveitar'}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            {count && (
              <div className="flex items-center gap-1.5" aria-label="Tempo restante da campanha">
                {[
                  [count.d, 'dias'],
                  [count.h, 'h'],
                  [count.m, 'min'],
                  [count.s, 's'],
                ].map(([v, l]) => (
                  <span key={l as string} className={`min-w-[52px] rounded-xl px-2 py-1.5 text-center ${t.count}`}>
                    <span className="block text-lg font-semibold tabular-nums leading-tight">{String(v).padStart(2, '0')}</span>
                    <span className="block text-[0.6rem] uppercase tracking-wider opacity-60">{l}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

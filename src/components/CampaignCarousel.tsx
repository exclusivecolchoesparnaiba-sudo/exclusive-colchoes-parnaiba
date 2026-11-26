'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Campaign } from '@/lib/campaign';
import { CampaignBanner } from './CampaignBanner';

const INTERVAL = 6000;

/**
 * Mostra um banner sozinho ou, se houver vários ativos, um carrossel:
 * troca automática a cada 6 s, pausa ao passar o mouse, arrastar no celular,
 * setas e indicadores. Os slides ficam empilhados para a altura não "pular".
 */
export function CampaignCarousel({ campaigns }: { campaigns: Campaign[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const n = campaigns.length;

  const go = useCallback((to: number) => setI(((to % n) + n) % n), [n]);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (n < 2 || paused || reduced) return;
    const t = setTimeout(() => {
      if (document.visibilityState === 'visible') go(i + 1);
    }, INTERVAL);
    return () => clearTimeout(t);
  }, [i, n, paused, reduced, go]);

  if (n === 0) return null;
  if (n === 1) return <CampaignBanner campaign={campaigns[0]} />;

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Campanhas e promoções"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const s = touch.current;
        touch.current = null;
        setPaused(false);
        if (!s) return;
        const dx = e.changedTouches[0].clientX - s.x;
        const dy = e.changedTouches[0].clientY - s.y;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(i + (dx < 0 ? 1 : -1));
      }}
      className="relative"
    >
      <div className="grid">
        {campaigns.map((c, idx) => {
          const active = idx === i;
          return (
            <div
              key={c.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} de ${n}: ${c.campanha}`}
              aria-hidden={!active}
              // @ts-expect-error inert é suportado pelos navegadores atuais
              inert={active ? undefined : ''}
              className={`[grid-area:1/1] transition-[opacity,transform] duration-700 ease-out ${
                active ? 'z-10 opacity-100' : 'pointer-events-none z-0 scale-[0.985] opacity-0'
              }`}
            >
              <CampaignBanner campaign={c} />
            </div>
          );
        })}
      </div>

      <div className="container mt-3 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => go(i - 1)}
          aria-label="Banner anterior"
          className="hidden h-8 w-8 items-center justify-center rounded-full text-ink-mute transition hover:bg-ink/[0.06] hover:text-ink sm:flex"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-1.5">
          {campaigns.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => go(idx)}
              aria-label={`Ver banner ${idx + 1}: ${c.campanha}`}
              aria-current={idx === i}
              className="group flex h-6 items-center"
            >
              <span
                className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-500 ${
                  idx === i ? 'w-8 bg-ink/15' : 'w-1.5 bg-ink/20 group-hover:bg-ink/40'
                }`}
              >
                {idx === i && (
                  <span
                    key={`${i}-${paused}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-brand"
                    style={
                      paused || reduced
                        ? { width: '100%' }
                        : { width: '0%', animation: `banner-progress ${INTERVAL}ms linear forwards` }
                    }
                  />
                )}
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(i + 1)}
          aria-label="Próximo banner"
          className="hidden h-8 w-8 items-center justify-center rounded-full text-ink-mute transition hover:bg-ink/[0.06] hover:text-ink sm:flex"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

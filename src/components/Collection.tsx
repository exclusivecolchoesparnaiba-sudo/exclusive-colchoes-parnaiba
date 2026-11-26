'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Ruler, ShieldCheck, X } from 'lucide-react';
import { products, categories, sizes, WARRANTY_YEARS, type Product } from '@/lib/products';
import { FirmnessMeter, Reveal, WhatsIcon, WhatsLink } from './ui';

type Filter = (typeof categories)[number]['id'];

const msg = (p: Product) =>
  `Olá! Vi o colchão Ortobom ${p.name} no site da Exclusive e gostaria de saber valores, tamanhos e condições de pagamento.`;

export function Collection() {
  const [filter, setFilter] = useState<Filter>('todos');
  const [active, setActive] = useState<Product | null>(null);
  const railRef = useRef<HTMLUListElement>(null);

  // No carrossel mobile, volta ao primeiro colchão sempre que o filtro muda.
  const selectFilter = (id: Filter) => {
    setFilter(id);
    railRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  };

  const list = useMemo(
    () =>
      products.filter((p) =>
        filter === 'todos' ? true : p.category === filter,
      ),
    [filter],
  );

  return (
    <section id="colchoes" className="relative py-24 md:py-32">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Linha Premium Ortobom</p>
            <h2 className="mt-5 text-display-lg font-semibold">
              Conforto premium com <span className="serif-accent text-brand">{WARRANTY_YEARS} anos de garantia.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-ink-soft">
              Trabalhamos com a linha premium Ortobom: colchões de molas ensacadas e espuma de alta tecnologia, todos com{' '}
              {WARRANTY_YEARS} anos de garantia. Toque no colchão para ver os detalhes e peça valores no WhatsApp.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div
              role="tablist"
              aria-label="Filtrar colchões"
              className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0"
            >
              {categories.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={filter === c.id}
                  onClick={() => selectFilter(c.id)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                    filter === c.id
                      ? 'border-ink bg-ink text-white'
                      : 'border-ink/12 bg-white text-ink-soft hover:border-ink/30 hover:text-ink'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <p className="mt-10 flex items-center gap-2 text-sm text-ink-mute sm:hidden">
          <span className="font-semibold text-ink">{list.length} modelos</span> · deslize para ver mais →
        </p>
        <motion.ul
          ref={railRef}
          layout
          className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:mt-14 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                layout
                key={p.id}
                className="w-[84%] shrink-0 snap-start sm:w-auto"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.05, ease: [0.2, 0.7, 0.1, 1] }}
              >
                <ProductCard p={p} onOpen={() => setActive(p)} />
              </motion.li>
            ))}
            <motion.li layout key="mais" className="w-[84%] shrink-0 snap-start sm:w-auto">
              <MoreCard />
            </motion.li>
          </AnimatePresence>
        </motion.ul>


      </div>

      <QuickView product={active} onClose={() => setActive(null)} />
    </section>
  );
}

function MoreCard() {
  return (
    <div className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-ink p-8 text-white">
      <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/60 blur-3xl" />
      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-200">Linha completa Ortobom</p>
        <p className="mt-4 font-serif text-[2.4rem] leading-[1.05]">Procurando outro modelo, base box ou travesseiro?</p>
        <p className="mt-4 text-white/65">
          Trabalhamos com a linha completa Ortobom: colchões, bases, cabeceiras, travesseiros e acessórios.
        </p>
      </div>
      <WhatsLink
        source="colecao-outros"
        message="Olá! Estou procurando um modelo/produto Ortobom que não vi no site. Vocês podem me ajudar?"
        className="btn-whats relative mt-8 w-full"
      >
        <WhatsIcon />
        Consultar disponibilidade
      </WhatsLink>
    </div>
  );
}

function ProductCard({ p, onOpen }: { p: Product; onOpen: () => void }) {
  return (
    <article className="group">
      <button
        type="button"
        onClick={onOpen}
        className="relative block w-full overflow-hidden rounded-3xl border border-ink/[0.06] bg-white text-left"
        aria-label={`Ver detalhes do colchão ${p.name}`}
      >
        <div className="relative aspect-[4/4.2]">
          <Image
            src={p.images[0]}
            alt={`Colchão Ortobom ${p.name}`}
            fill
            sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 100vw"
            className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.05]"
          />
          {p.images[1] && (
            <Image
              src={p.images[1]}
              alt=""
              fill
              sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 100vw"
              className="object-cover opacity-0 transition duration-700 group-hover:opacity-100"
            />
          )}
        </div>
        {p.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
            {p.badge}
          </span>
        )}
        <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-soft transition duration-500 group-hover:bg-ink group-hover:text-white">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </button>

      <div className="px-1 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{p.tech}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">Colchão {p.name}</h3>
        <p className="mt-1.5 text-ink-soft">{p.tagline}</p>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8rem] font-medium text-ink-mute">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-brand" /> {WARRANTY_YEARS} anos de garantia
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Ruler className="h-4 w-4 text-brand" /> {p.height} cm de altura
          </span>
        </p>
        <div className="mt-5">
          <FirmnessMeter value={p.firmness} label={p.firmnessLabel} />
        </div>
        <div className="mt-6 flex gap-2">
          <WhatsLink source="card" product={p.name} message={msg(p)} className="btn-whats flex-1 !min-h-[48px] !px-4 !text-sm">
            <WhatsIcon className="h-[18px] w-[18px]" />
            Consultar valores
          </WhatsLink>
          <button type="button" onClick={onOpen} className="btn-ghost !min-h-[48px] !px-5 !text-sm">
            Detalhes
          </button>
        </div>
      </div>
    </article>
  );
}

function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % product.images.length);
      if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + product.images.length) % product.images.length);
    };
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Colchão ${product.name}`}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
            className="relative z-10 grid max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-[2rem] bg-sand-50 md:grid-cols-2 md:overflow-hidden md:rounded-[2rem]"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur hover:bg-white"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-square bg-white md:aspect-auto md:h-full md:min-h-[560px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={idx}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <Image
                    src={product.images[idx]}
                    alt={`Colchão Ortobom ${product.name} – foto ${idx + 1}`}
                    fill
                    sizes="(min-width:768px) 50vw, 100vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
              {product.images.length > 1 && (
                <>
                  <button
                    aria-label="Foto anterior"
                    onClick={() => setIdx((i) => (i - 1 + product.images.length) % product.images.length)}
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-soft"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    aria-label="Próxima foto"
                    onClick={() => setIdx((i) => (i + 1) % product.images.length)}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-soft"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5">
                    {product.images.map((_, i) => (
                      <button
                        key={i}
                        aria-label={`Ver foto ${i + 1}`}
                        onClick={() => setIdx(i)}
                        className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-6 bg-white' : 'w-1.5 bg-white/60'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-col p-6 sm:p-8 md:max-h-[92svh] md:overflow-y-auto md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{product.tech}</p>
              <h3 className="mt-3 text-4xl font-semibold tracking-tight">
                Colchão <span className="serif-accent">{product.name}</span>
              </h3>
              <p className="mt-4 leading-relaxed text-ink-soft">{product.description}</p>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white p-4 shadow-soft">
                  <ShieldCheck className="h-5 w-5 text-brand" />
                  <p className="mt-2 text-sm font-semibold">{WARRANTY_YEARS} anos de garantia</p>
                  <p className="text-xs text-ink-mute">Linha Premium Ortobom</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-soft">
                  <Ruler className="h-5 w-5 text-brand" />
                  <p className="mt-2 text-sm font-semibold">{product.height} cm de altura</p>
                  <p className="text-xs text-ink-mute">{sizes.join(', ')}</p>
                </div>
                <div className="col-span-2 rounded-2xl bg-white p-5 shadow-soft">
                  <FirmnessMeter value={product.firmness} label={product.firmnessLabel} />
                </div>
              </div>

              <ul className="mt-7 space-y-3">
                {product.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[0.95rem]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2">
                {product.idealFor.map((t) => (
                  <span key={t} className="rounded-full border border-ink/10 px-3 py-1.5 text-xs font-medium text-ink-soft">
                    Ideal para: {t}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <WhatsLink source="modal" product={product.name} message={msg(product)} className="btn-whats w-full">
                  <WhatsIcon />
                  Pedir valores e tamanhos no WhatsApp
                </WhatsLink>
                <p className="mt-3 text-center text-xs text-ink-mute">
                  Fotos ilustrativas. Cama box vendida separadamente.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

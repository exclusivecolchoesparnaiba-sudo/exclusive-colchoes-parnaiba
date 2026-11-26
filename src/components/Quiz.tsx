'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import { products, type Product } from '@/lib/products';
import { whatsappLink, asset } from '@/lib/site';
import { track } from '@/lib/track';
import { Reveal, WhatsIcon } from './ui';

type Answers = { who?: string; feel?: string; priority?: string; size?: string };

const steps: {
  key: keyof Answers;
  title: string;
  options: { value: string; label: string; hint?: string }[];
}[] = [
  {
    key: 'who',
    title: 'Quem vai dormir no colchão?',
    options: [
      { value: 'solo', label: 'Só eu', hint: 'Durmo sozinho(a)' },
      { value: 'casal', label: 'Casal', hint: 'Dividimos a cama' },
      { value: 'familia', label: 'Filhos ou hóspedes', hint: 'Quarto de criança, adolescente ou visita' },
    ],
  },
  {
    key: 'feel',
    title: 'Qual sensação você prefere ao deitar?',
    options: [
      { value: 'macio', label: 'Macio e acolhedor', hint: 'Gosto de “afundar” um pouco' },
      { value: 'equilibrado', label: 'Equilibrado', hint: 'Nem duro, nem mole' },
      { value: 'firme', label: 'Firme', hint: 'Gosto de sustentação' },
      { value: 'nao-sei', label: 'Não sei', hint: 'Quero ajuda para decidir' },
    ],
  },
  {
    key: 'priority',
    title: 'O que é mais importante para você?',
    options: [
      { value: 'coluna', label: 'Aliviar dores nas costas', hint: 'Sustentação e alinhamento' },
      { value: 'calor', label: 'Dormir sem calor', hint: 'Tecidos frescos e ventilação' },
      { value: 'movimento', label: 'Não sentir o outro se mexer', hint: 'Movimento independente' },
      { value: 'custo', label: 'Melhor custo-benefício', hint: 'Qualidade com bom preço' },
    ],
  },
  {
    key: 'size',
    title: 'Qual tamanho você procura?',
    options: [
      { value: 'Solteiro', label: 'Solteiro' },
      { value: 'Casal', label: 'Casal' },
      { value: 'Queen', label: 'Queen' },
      { value: 'King', label: 'King' },
      { value: 'Ainda não sei', label: 'Ainda não sei' },
    ],
  },
];

const label = (k: keyof Answers, v?: string) => steps.find((s) => s.key === k)?.options.find((o) => o.value === v)?.label ?? v;

function score(p: Product, a: Answers) {
  let s = 0;
  const target = a.feel === 'macio' ? 2.3 : a.feel === 'firme' ? 4.5 : 3.1;
  s += 4 - Math.abs(p.firmness - target) * 1.6;
  if (a.feel === 'nao-sei' && p.id === 'exclusive-gel') s += 2;
  if (a.feel === 'macio' && p.traits.plush) s += 1.2;
  if (a.who === 'casal' && p.traits.couple) s += 1.5;
  if (a.who === 'familia' && p.traits.value) s += 1.5;
  if (a.priority === 'coluna' && p.traits.spine) s += 2.2;
  if (a.priority === 'calor' && p.traits.cool) s += 2.2;
  if (a.priority === 'movimento' && p.category === 'molas') s += 2.2;
  if (a.priority === 'custo' && p.traits.value) s += 2.2;
  return s;
}

export function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const done = step >= steps.length;

  const results = useMemo(() => {
    if (!done) return [];
    const ranked = products.map((p) => ({ p, s: score(p, answers) })).sort((a, b) => b.s - a.s);
    const max = ranked[0].s;
    return ranked.slice(0, 3).map((r, i) => ({ ...r, match: Math.round(98 - i * 4 - (max - r.s) * 2) }));
  }, [done, answers]);

  const choose = (key: keyof Answers, value: string) => {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    setTimeout(() => {
      setStep((s) => s + 1);
      if (step + 1 >= steps.length) {
        const top = products
          .map((p) => ({ p, s: score(p, next) }))
          .sort((a, b) => b.s - a.s)
          .slice(0, 3)
          .map((r) => r.p.name);
        track('quiz_complete', { source: 'quiz', product: top[0], details: { ...next, recomendados: top } });
      }
    }, 180);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  const message = () =>
    [
      'Olá! Fiz o teste do colchão ideal no site da Exclusive. 😊',
      '',
      `• Para: ${label('who', answers.who)}`,
      `• Sensação: ${label('feel', answers.feel)}`,
      `• Prioridade: ${label('priority', answers.priority)}`,
      `• Tamanho: ${answers.size}`,
      '',
      `Modelos sugeridos: ${results.map((r) => r.p.name).join(', ')}.`,
      'Podem me passar valores e condições?',
    ].join('\n');

  return (
    <section id="ideal" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-brand/50 blur-[120px]" />
        <div className="absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-brand-400/25 blur-[120px]" />
      </div>

      <div className="container relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="min-w-0">
          <p className="eyebrow !text-brand-200">Teste rápido · 30 segundos</p>
          <h2 className="mt-5 text-display-lg font-semibold">
            Descubra seu <span className="serif-accent text-brand-200">colchão ideal.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
            Responda 4 perguntas e receba uma recomendação personalizada. Depois, é só enviar o resultado para nossa equipe
            no WhatsApp e receber valores e condições.
          </p>

          <div className="mt-10 hidden items-center gap-4 lg:flex">
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl">
              <Image src={asset('site/detalhe-gel.webp')} alt="" fill sizes="80px" className="object-cover" />
            </div>
            <p className="max-w-xs text-sm text-white/60">
              Prefere sentir pessoalmente? Venha deitar nos colchões do nosso showroom na Av. São Sebastião.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} className="min-w-0">
          <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-10">
            {/* progresso */}
            <div className="mb-8 flex items-center justify-between gap-4">
              <div className="flex flex-1 gap-1.5" aria-hidden>
                {steps.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i < step || done ? 'bg-brand-200' : 'bg-white/15'}`}
                  />
                ))}
              </div>
              <span className="text-xs font-medium tabular-nums text-white/60" aria-live="polite">
                {done ? 'Resultado' : `${step + 1} de ${steps.length}`}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {!done ? (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }}
                >
                  <h3 className="font-serif text-[2rem] leading-tight sm:text-4xl">{steps[step].title}</h3>
                  <div className={`mt-8 grid gap-3 ${steps[step].options.length > 3 ? 'sm:grid-cols-2' : ''}`}>
                    {steps[step].options.map((o) => {
                      const selected = answers[steps[step].key] === o.value;
                      return (
                        <button
                          key={o.value}
                          type="button"
                          onClick={() => choose(steps[step].key, o.value)}
                          className={`group flex min-h-[64px] items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition ${
                            selected
                              ? 'border-brand-200 bg-white text-ink'
                              : 'border-white/12 bg-white/[0.03] hover:border-white/40 hover:bg-white/[0.08]'
                          }`}
                        >
                          <span>
                            <span className="block font-semibold">{o.label}</span>
                            {o.hint && (
                              <span className={`mt-0.5 block text-sm ${selected ? 'text-ink-soft' : 'text-white/55'}`}>{o.hint}</span>
                            )}
                          </span>
                          <span
                            className={`h-5 w-5 shrink-0 rounded-full border-2 transition ${
                              selected ? 'border-brand bg-brand' : 'border-white/30 group-hover:border-white/70'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => s - 1)}
                      className="mt-6 inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" /> Voltar
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <p className="inline-flex items-center gap-2 text-sm font-medium text-brand-200">
                    <Sparkles className="h-4 w-4" /> Seleção personalizada para você
                  </p>
                  <h3 className="mt-3 font-serif text-[2rem] leading-tight sm:text-4xl">Seus colchões recomendados</h3>

                  <ul className="mt-7 space-y-3">
                    {results.map(({ p, match }, i) => (
                      <li
                        key={p.id}
                        className={`flex items-center gap-4 rounded-2xl p-3 pr-5 ${i === 0 ? 'bg-white text-ink' : 'bg-white/[0.06]'}`}
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand-100">
                          <Image src={p.images[0]} alt={`Colchão ${p.name}`} fill sizes="80px" className="object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          {i === 0 && (
                            <span className="mb-1 inline-block rounded-full bg-brand px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-white">
                              Melhor opção
                            </span>
                          )}
                          <p className="truncate font-semibold">Colchão {p.name}</p>
                          <p className={`truncate text-sm ${i === 0 ? 'text-ink-soft' : 'text-white/60'}`}>{p.tech}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-serif text-2xl leading-none">{match}%</p>
                          <p className={`text-[0.65rem] uppercase tracking-wider ${i === 0 ? 'text-ink-mute' : 'text-white/50'}`}>
                            compatível
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={whatsappLink(message())}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track('whatsapp_click', { source: 'quiz-resultado', product: results[0]?.p.name })}
                    className="btn-whats mt-8 w-full"
                  >
                    <WhatsIcon />
                    Receber valores no WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="mx-auto mt-5 flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" /> Refazer o teste
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

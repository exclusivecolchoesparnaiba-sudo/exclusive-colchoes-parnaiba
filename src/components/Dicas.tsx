'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  BookOpen,
  CigaretteOff,
  Clock,
  Cloud,
  Coffee,
  Dumbbell,
  Hourglass,
  Moon,
  NotebookPen,
  Smartphone,
  Sparkles,
  SunMedium,
  Users,
  Utensils,
  Wine,
  type LucideIcon,
} from 'lucide-react';
import { Reveal, WhatsIcon, WhatsLink } from './ui';

type Tip = { icon: LucideIcon; tag: string; title: string; text: string };

/** Dicas adaptadas do Manual do Sono Ortobom. */
const tips: Tip[] = [
  {
    icon: Clock,
    tag: 'Rotina',
    title: 'Mantenha horários regulares',
    text: 'Levante-se sempre na mesma hora, mesmo depois de dormir tarde. Mudar muito a rotina no fim de semana cobra a conta na segunda.',
  },
  {
    icon: Moon,
    tag: 'Rotina',
    title: 'Crie um ritual de sono',
    text: 'Uma música calma, uma ducha ou um livro: escolha o seu ritual e repita todas as noites. O corpo aprende que é hora de descansar.',
  },
  {
    icon: Dumbbell,
    tag: 'Rotina',
    title: 'Faça exercícios regularmente',
    text: '20 a 30 minutos de caminhada, natação ou bicicleta, ou um esporte 3 vezes por semana. O melhor horário é pela manhã.',
  },
  {
    icon: SunMedium,
    tag: 'Rotina',
    title: 'Dorme mal à noite? Evite a soneca',
    text: 'Se bater o sono depois do almoço, faça 10 minutos de atividade física. Isso acelera o metabolismo e espanta a sonolência.',
  },
  {
    icon: NotebookPen,
    tag: 'Rotina',
    title: 'Deixe as preocupações no papel',
    text: 'Antes de deitar, anote o que precisa fazer no dia seguinte. Tirar essa responsabilidade da cabeça ajuda a mente a relaxar.',
  },
  {
    icon: Coffee,
    tag: 'Alimentação',
    title: 'Cuidado com os estimulantes',
    text: 'Café, chá, chocolate e refrigerante seguem agindo por 2 a 4 horas. Evite consumir no fim da tarde e à noite.',
  },
  {
    icon: Utensils,
    tag: 'Alimentação',
    title: 'Nem muito, nem pouco no jantar',
    text: 'Comer demais antes de deitar pesa e favorece o refluxo. Ir dormir com fome também atrapalha: prefira algo leve.',
  },
  {
    icon: Wine,
    tag: 'Alimentação',
    title: 'Beba com moderação',
    text: 'O álcool pode até dar sono, mas reduz o sono profundo. Você dorme mais cedo e descansa menos.',
  },
  {
    icon: CigaretteOff,
    tag: 'Alimentação',
    title: 'Não fume',
    text: 'A nicotina é ainda mais estimulante que a cafeína e encurta as fases de sono profundo. Quem para de fumar dorme melhor.',
  },
  {
    icon: BedDouble,
    tag: 'Ambiente',
    title: 'Quarto escuro, silencioso e fresco',
    text: 'Deixe o quarto bem escuro, longe de barulho e, se possível, com temperatura agradável. Colchão, travesseiro e roupa de cama fazem grande diferença.',
  },
  {
    icon: Smartphone,
    tag: 'Ambiente',
    title: 'Cama é lugar de dormir',
    text: 'Evite trabalhar, comer ou ficar no celular na cama. Assim o corpo associa a cama ao descanso e adormece mais rápido.',
  },
  {
    icon: Bath,
    tag: 'Ambiente',
    title: 'Relaxe a musculatura',
    text: 'Banho quente, alongamento ou massagem pouco antes de deitar relaxam os músculos e ajudam bastante a pegar no sono.',
  },
  {
    icon: Sparkles,
    tag: 'Ambiente',
    title: 'Qualidade, não quantidade',
    text: 'Seis horas de sono profundo valem mais que oito de sono leve e interrompido. O termômetro é como você acorda.',
  },
  {
    icon: Cloud,
    tag: 'Travesseiro',
    title: 'Troque o travesseiro a cada 2 anos',
    text: 'Com o tempo ele acumula ácaros e perde o suporte. A altura certa preenche o espaço entre o ombro e a cabeça, sem forçar a cervical.',
  },
  {
    icon: BedDouble,
    tag: 'Na hora de comprar',
    title: 'Deite antes de escolher',
    text: 'Sentar ou apertar o colchão não basta. Deite nas posições em que você dorme e fique alguns minutos sentindo o conforto.',
  },
  {
    icon: Users,
    tag: 'Na hora de comprar',
    title: 'Escolha a dois',
    text: 'Se você divide a cama, traga quem dorme com você. O colchão é um bem compartilhado e precisa agradar aos dois.',
  },
  {
    icon: Hourglass,
    tag: 'Na hora de comprar',
    title: 'Pense no longo prazo',
    text: 'Um colchão acompanha você por anos. Escolha com calma e não deixe uma pequena diferença de preço decidir pelo seu descanso.',
  },
];

const tagColor: Record<string, string> = {
  Rotina: 'bg-brand-50 text-brand',
  Alimentação: 'bg-[#FBEFE3] text-[#9A5A1E]',
  Ambiente: 'bg-[#E9F3EE] text-[#2F6B4F]',
  Travesseiro: 'bg-[#EEF0FA] text-[#3B4A9C]',
  'Na hora de comprar': 'bg-ink text-white',
};

export function Dicas() {
  const railRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
  }, []);

  useEffect(() => {
    update();
    const el = railRef.current;
    el?.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 20 : 320;
    el.scrollBy({ left: dir * step * (window.innerWidth >= 1024 ? 2 : 1), behavior: 'smooth' });
  };

  return (
    <section id="dicas" className="overflow-hidden bg-white py-24 md:py-32" aria-labelledby="dicas-titulo">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Manual do Sono Ortobom</p>
            <h2 id="dicas-titulo" className="mt-5 text-display-lg font-semibold">
              Dicas para <span className="serif-accent text-brand">dormir melhor.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-ink-soft">
              Pequenos hábitos que fazem grande diferença no seu descanso, do jantar à escolha do colchão.
            </p>
          </Reveal>

          <Reveal delay={120} className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              disabled={edges.start}
              aria-label="Dicas anteriores"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              disabled={edges.end}
              aria-label="Próximas dicas"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </Reveal>
        </div>
      </div>

      <ul
        ref={railRef}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 xl:px-[calc((100%_-_1280px)/2_+_1.25rem)] [scroll-padding-inline:1.25rem] xl:[scroll-padding-inline:calc((100%_-_1280px)/2_+_1.25rem)]"
        aria-label="Dicas de sono"
      >
        {tips.map((t, i) => (
          <li key={t.title} className="w-[78%] max-w-[340px] shrink-0 snap-start sm:w-[320px]">
            <article className="group relative flex h-full min-h-[300px] flex-col rounded-3xl border border-ink/[0.07] bg-sand-50 p-7 transition duration-500 hover:-translate-y-1 hover:border-ink/15 hover:bg-white hover:shadow-lift">
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand shadow-soft transition group-hover:bg-brand group-hover:text-white">
                  <t.icon className="h-[22px] w-[22px]" strokeWidth={1.7} />
                </span>
                <span className="font-serif text-4xl leading-none text-ink/15">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <span className={`mt-6 self-start rounded-full px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] ${tagColor[t.tag]}`}>
                {t.tag}
              </span>
              <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight">{t.title}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{t.text}</p>
            </article>
          </li>
        ))}

        <li className="w-[78%] max-w-[340px] shrink-0 snap-start sm:w-[320px]">
          <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl bg-brand p-7 text-white">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="relative">
              <BookOpen className="h-7 w-7 text-brand-100" strokeWidth={1.6} />
              <p className="mt-6 font-serif text-[2rem] leading-[1.08]">O primeiro passo é o colchão certo.</p>
              <p className="mt-3 text-[0.95rem] text-white/75">
                Venha deitar nos nossos colchões ou tire suas dúvidas com a nossa equipe.
              </p>
            </div>
            <WhatsLink
              source="dicas"
              message="Olá! Vi as dicas de sono no site e queria ajuda para escolher meu colchão."
              className="btn relative mt-6 w-full bg-white text-ink hover:bg-sand-100"
            >
              <WhatsIcon className="h-5 w-5 text-whats" />
              Falar com a equipe
            </WhatsLink>
          </div>
        </li>
      </ul>

      <div className="container mt-6 flex items-center gap-4">
        <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10" aria-hidden>
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-brand transition-[width] duration-200"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
        <p className="shrink-0 text-xs text-ink-mute">
          <span className="md:hidden">Deslize para ver mais · </span>Fonte: Manual do Sono Ortobom
        </p>
      </div>
    </section>
  );
}

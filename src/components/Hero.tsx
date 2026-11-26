import Image from 'next/image';
import { ArrowDown, Star, Truck, CreditCard, BadgeCheck } from 'lucide-react';
import { WhatsIcon, WhatsLink } from './ui';
import { site, asset } from '@/lib/site';

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pt-[72px]">
      {/* fundo */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-brand-100/70 blur-3xl" />
        <div className="absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-sand-200/80 blur-3xl" />
      </div>

      <div className="container grid items-center gap-12 pb-16 pt-10 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-16">
        <div className="max-w-2xl">
          <p className="eyebrow">Loja especializada Ortobom · Parnaíba-PI</p>

          <h1 className="mt-6 text-display-xl font-semibold text-ink">
            O sono que você
            <br />
            merece começa <span className="serif-accent text-brand">aqui.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
            Colchões da linha premium Ortobom, com molas ensacadas e espumas de alta tecnologia e 5 anos de garantia. Atendimento de quem entende de sono.
            Escolha com calma, tire dúvidas e receba condições especiais pelo WhatsApp.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <WhatsLink source="hero" className="btn-whats sm:!px-8">
              <WhatsIcon />
              Quero meu orçamento
            </WhatsLink>
            <a href="#ideal" className="btn-ghost">
              Descobrir meu colchão ideal
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/10 pt-7 text-sm text-ink-soft sm:grid-cols-4 sm:gap-4">
            <li className="flex items-center gap-2.5">
              <span className="flex text-gold">
                <Star className="h-4 w-4 fill-current" />
              </span>
              <span>
                <strong className="block text-ink">{site.googleRating} no Google</strong>
                avaliação dos clientes
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <CreditCard className="h-4 w-4 shrink-0 text-brand" />
              <span>
                <strong className="block text-ink">Até 10x</strong>
                sem juros
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Truck className="h-4 w-4 shrink-0 text-brand" />
              <span>
                <strong className="block text-ink">Entregamos</strong>
                Parnaíba e região
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <BadgeCheck className="h-4 w-4 shrink-0 text-brand" />
              <span>
                <strong className="block text-ink">5 anos</strong>
                de garantia
              </span>
            </li>
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift sm:aspect-[5/5] lg:aspect-[4/5]">
            <Image
              src={asset('site/hero-premium.webp')}
              alt="Quarto aconchegante com colchão Ortobom Exclusive Foam"
              fill
              priority
              sizes="(min-width:1024px) 46vw, 100vw"
              className="object-cover object-[45%_50%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
              <div className="rounded-2xl border border-white/25 bg-white/15 px-4 py-3 text-white backdrop-blur-md">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/75">Venha deitar</p>
                <p className="mt-0.5 font-serif text-xl leading-tight sm:text-2xl">Teste antes de escolher</p>
              </div>
            </div>
          </div>

          {/* selo flutuante */}
          <div className="absolute -left-4 top-8 hidden rounded-2xl border border-ink/5 bg-white/95 p-4 shadow-lift backdrop-blur md:block lg:-left-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white">
                <span className="font-serif text-xl leading-none">5,0</span>
              </div>
              <div>
                <div className="flex text-gold">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-0.5 text-xs font-medium text-ink-soft">Nota máxima no Google</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

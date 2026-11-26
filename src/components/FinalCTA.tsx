'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { whatsappLink, asset } from '@/lib/site';
import { track } from '@/lib/track';
import { Reveal, WhatsIcon } from './ui';

const interesses = ['Colchão', 'Conjunto box + colchão', 'Cabeceira', 'Travesseiros', 'Ainda não sei'];

export function FinalCTA() {
  const [nome, setNome] = useState('');
  const [interesse, setInteresse] = useState(interesses[0]);
  const [bairro, setBairro] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const primeiroNome = nome.trim().split(' ')[0];
    const text = [
      `Olá! Meu nome é ${nome.trim()}. 😊`,
      `Tenho interesse em: ${interesse}.`,
      bairro.trim() ? `Sou de: ${bairro.trim()}.` : '',
      'Vim pelo site da Exclusive e gostaria de receber valores e condições.',
    ]
      .filter(Boolean)
      .join('\n');
    track('quote_request', { source: 'form-final', name: primeiroNome, product: interesse, details: { bairro: bairro.trim() || null } });
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="orcamento" className="relative overflow-hidden bg-brand py-24 text-white md:py-32">
      <div aria-hidden className="absolute inset-0">
        <Image src={asset('site/relax.webp')} alt="" fill sizes="100vw" className="object-cover opacity-[0.16] mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand via-brand/95 to-brand-900" />
      </div>

      <div className="container relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow !text-white/70">Atendimento exclusivo</p>
          <h2 className="mt-5 text-display-lg font-semibold">
            Sua próxima noite pode ser <span className="serif-accent text-brand-100">a melhor da sua vida.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
            Deixe seu nome e o que você procura. Abrimos o WhatsApp com sua mensagem pronta e nossa equipe responde com
            valores e condições especiais.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={submit} className="rounded-[2rem] bg-white p-6 text-ink shadow-lift sm:p-9">
            <h3 className="font-serif text-3xl leading-tight">Peça seu orçamento</h3>
            <p className="mt-1 text-sm text-ink-mute">Resposta rápida pelo WhatsApp.</p>

            <label className="mt-7 block">
              <span className="text-sm font-medium">Seu nome</span>
              <input
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Como podemos te chamar?"
                className="mt-2 h-[52px] w-full rounded-xl border border-ink/12 bg-sand-50 px-4 text-base outline-none transition placeholder:text-ink-mute/70 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
              />
            </label>

            <fieldset className="mt-5">
              <legend className="text-sm font-medium">O que você procura?</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {interesses.map((i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setInteresse(i)}
                    aria-pressed={interesse === i}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      interesse === i ? 'border-brand bg-brand text-white' : 'border-ink/12 text-ink-soft hover:border-ink/30'
                    }`}
                  >
                    {i}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="mt-5 block">
              <span className="text-sm font-medium">
                Bairro ou cidade <span className="font-normal text-ink-mute">(opcional)</span>
              </span>
              <input
                maxLength={80}
                value={bairro}
                onChange={(e) => setBairro(e.target.value)}
                placeholder="Para consultarmos a entrega"
                className="mt-2 h-[52px] w-full rounded-xl border border-ink/12 bg-sand-50 px-4 text-base outline-none transition placeholder:text-ink-mute/70 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
              />
            </label>

            <button type="submit" className="btn-whats mt-7 w-full">
              <WhatsIcon />
              Enviar pelo WhatsApp
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 text-center text-xs text-ink-mute">Seus dados são usados apenas para o seu atendimento.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

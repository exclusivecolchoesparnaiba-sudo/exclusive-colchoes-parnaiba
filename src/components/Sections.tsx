import Image from 'next/image';
import { Armchair, Layers, MapPin, MessagesSquare, ShieldCheck, Truck, Wallet, Navigation, Star, Clock } from 'lucide-react';
import { site, asset } from '@/lib/site';
import { Logo } from './Logo';
import { Reveal, WhatsIcon, WhatsLink, InstagramIcon } from './ui';

/* ---------------------------------- Diferenciais ---------------------------------- */

const perks = [
  {
    icon: MessagesSquare,
    title: 'Atendimento consultivo',
    text: 'Entendemos sua rotina, seu corpo e o seu jeito de dormir antes de indicar qualquer colchão.',
  },
  {
    icon: Armchair,
    title: 'Showroom para testar',
    text: 'Deite, compare firmezas e sinta a diferença entre os modelos de molas ensacadas e de espuma.',
  },
  {
    icon: Wallet,
    title: 'Até 10x sem juros',
    text: 'Condições de pagamento facilitadas para você investir no seu sono sem apertar o orçamento.',
  },
  {
    icon: Truck,
    title: 'Entrega em Parnaíba e região',
    text: 'Levamos seu colchão até você, com o cuidado que um produto Ortobom merece.',
  },
  {
    icon: ShieldCheck,
    title: '5 anos de garantia',
    text: 'Trabalhamos com a linha premium Ortobom: produtos originais de fábrica com 5 anos de garantia.',
  },
  {
    icon: Layers,
    title: 'Linha completa',
    text: 'Colchões, bases box, cabeceiras, travesseiros e acessórios para montar o quarto completo.',
  },
];

export function Diferenciais() {
  return (
    <section id="diferenciais" className="py-24 md:py-32">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:sticky lg:top-28">
              <Image
                src={asset('site/casal.webp')}
                alt="Mulher sorrindo sentada em colchão Ortobom"
                fill
               
                sizes="(min-width:1024px) 42vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-5 shadow-lift backdrop-blur sm:right-auto sm:max-w-[290px]">
                <p className="font-serif text-[1.65rem] leading-tight text-ink">“Dormir bem muda o dia inteiro.”</p>
                <p className="mt-2 text-sm text-ink-mute">É por isso que levamos a escolha do seu colchão a sério.</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">Por que a Exclusive</p>
              <h2 className="mt-5 text-display-lg font-semibold">
                Mais que vender colchões, <span className="serif-accent text-brand">cuidamos do seu descanso.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg text-ink-soft">
                Somos uma loja especializada Ortobom em Parnaíba. Aqui você é atendido por quem conhece cada tecnologia e
                ajuda você a escolher com segurança.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-ink/[0.07] bg-ink/[0.07] sm:grid-cols-2">
              {perks.map((p, i) => (
                <Reveal key={p.title} delay={(i % 2) * 90} className="bg-sand-50 p-7 transition hover:bg-white">
                  <p.icon className="h-6 w-6 text-brand" strokeWidth={1.6} />
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{p.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Como funciona ---------------------------------- */

const steps = [
  { n: '01', t: 'Escolha com calma', d: 'Explore os modelos no site ou faça o teste do colchão ideal em 30 segundos.' },
  { n: '02', t: 'Fale no WhatsApp', d: 'Nossa equipe tira suas dúvidas, indica o tamanho certo e envia valores e condições.' },
  { n: '03', t: 'Receba em casa', d: 'Feche o pedido e receba seu Ortobom em Parnaíba e região.' },
];

export function ComoFunciona() {
  return (
    <section className="relative overflow-hidden bg-sand-100 py-24 md:py-32">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">Simples assim</p>
            <h2 className="mt-5 text-display-lg font-semibold">
              Do primeiro “oi” à <span className="serif-accent text-brand">primeira noite</span> bem dormida.
            </h2>
          </Reveal>
          <ol className="mt-12 space-y-2">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 100} className="group flex gap-6 border-t border-ink/10 py-7">
                <span className="font-serif text-4xl leading-none text-brand/40 transition group-hover:text-brand">{s.n}</span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{s.t}</h3>
                  <p className="mt-2 text-ink-soft">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-6">
            <WhatsLink source="como-funciona">
              <WhatsIcon />
              Começar agora pelo WhatsApp
            </WhatsLink>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative">
          <div className="relative aspect-square overflow-hidden rounded-[2rem]">
            <Image
              src={asset('site/quarto-sleep.webp')}
              alt="Quarto com colchão Ortobom Exclusive Sleep"
              fill
             
              sizes="(min-width:1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-2 w-44 overflow-hidden rounded-2xl border-4 border-sand-100 shadow-lift sm:-left-8 sm:w-56">
            <div className="relative aspect-square">
              <Image src={asset('site/detalhe-gold.webp')} alt="Detalhe do Pillow Top do colchão Gold Ultragel" fill sizes="224px" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------- A loja ---------------------------------- */

export function Loja() {
  return (
    <section id="loja" className="py-24 md:py-32">
      <div className="container">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Visite nosso showroom</p>
          <h2 className="mt-5 text-display-lg font-semibold">
            Venha sentir a diferença <span className="serif-accent text-brand">pessoalmente.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="relative min-h-[420px] overflow-hidden rounded-[2rem]">
            <Image
              src={asset('site/fachada.webp')}
              alt="Fachada da loja Exclusive Colchões Ortobom em Parnaíba"
              fill
             
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover object-[50%_40%]"
            />
          </Reveal>

          <Reveal delay={100} className="flex flex-col gap-6">
            <div className="card grid gap-8 p-7 sm:grid-cols-2 sm:p-9">
              <div>
                <MapPin className="h-6 w-6 text-brand" strokeWidth={1.6} />
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-ink-mute">Endereço</h3>
                <p className="mt-2 text-lg leading-snug">
                  {site.address.street}
                  <br />
                  {site.address.district}, {site.address.city} – {site.address.state}
                  <br />
                  <span className="text-ink-mute">CEP {site.address.zip}</span>
                </p>
              </div>
              <div>
                <Clock className="h-6 w-6 text-brand" strokeWidth={1.6} />
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-ink-mute">Horário</h3>
                <dl className="mt-2 space-y-1 text-lg leading-snug">
                  {site.hours.map((h) => (
                    <div key={h.days}>
                      <dt className="inline">{h.days}: </dt>
                      <dd className="inline text-ink-soft">{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={site.googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-brand"
                >
                  <Star className="h-4 w-4 fill-gold text-gold" /> {site.googleRating} no Google · ver avaliações
                </a>
              </div>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                <a href={site.mapsDirections} target="_blank" rel="noopener noreferrer" className="btn-dark flex-1">
                  <Navigation className="h-4 w-4" />
                  Como chegar
                </a>
                <WhatsLink
                  source="loja"
                  message="Olá! Quero visitar o showroom da Exclusive. Qual o melhor horário para ser atendido(a)?"
                  className="btn-ghost flex-1"
                >
                  <WhatsIcon className="h-5 w-5 text-whats" />
                  Agendar visita
                </WhatsLink>
              </div>
            </div>

            <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-[2rem] border border-ink/[0.07] bg-sand-100">
              <a
                href={site.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink-soft"
              >
                <MapPin className="h-7 w-7 text-brand" strokeWidth={1.6} />
                <span className="text-sm font-medium">Abrir no Google Maps</span>
              </a>
              <iframe
                title="Mapa da loja Exclusive Colchões Ortobom em Parnaíba"
                src={site.mapsEmbed}
                className="absolute inset-0 h-full w-full grayscale-[35%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- FAQ ---------------------------------- */

const faqs = [
  {
    q: 'Como faço para comprar?',
    a: 'É simples: escolha o modelo aqui no site (ou faça o teste do colchão ideal) e clique em “Consultar valores”. Você será atendido pelo WhatsApp, onde enviamos preços, tamanhos disponíveis e condições de pagamento. Se preferir, visite a loja.',
  },
  {
    q: 'Vocês entregam na minha cidade?',
    a: 'Entregamos em Parnaíba e região. Informe seu bairro ou cidade no WhatsApp e confirmamos prazo e condições de entrega para o seu endereço.',
  },
  {
    q: 'Quais as formas de pagamento?',
    a: 'Parcelamos em até 10x sem juros no cartão, conforme a condição vigente. Consulte também as opções à vista e as promoções do momento com nossa equipe.',
  },
  {
    q: 'Como escolher a firmeza certa?',
    a: 'Depende do seu peso, da posição em que você dorme e do que sente hoje. Quem dorme de lado costuma preferir conforto equilibrado; quem sente dores nas costas geralmente se adapta melhor a modelos mais firmes. O ideal é testar no showroom ou conversar com a gente.',
  },
  {
    q: 'Qual a diferença entre molas ensacadas e espuma?',
    a: 'Nas molas ensacadas cada mola trabalha de forma independente: o colchão é mais ventilado e você quase não sente o movimento de quem dorme ao lado. Os colchões de espuma oferecem sustentação uniforme e costumam ser a escolha para quem procura mais firmeza.',
  },
  {
    q: 'Os produtos têm garantia?',
    a: 'Sim. Trabalhamos com a linha premium Ortobom, com produtos originais de fábrica e 5 anos de garantia. Os detalhes da garantia de cada modelo são informados no momento da compra.',
  },
  {
    q: 'Vocês vendem cama box, cabeceira e travesseiros?',
    a: 'Sim! Trabalhamos com a linha completa Ortobom: bases box, cabeceiras, travesseiros, protetores e acessórios. Peça um orçamento do conjunto completo pelo WhatsApp.',
  },
];

export function FAQ() {
  return (
    <section id="duvidas" className="bg-white py-24 md:py-32">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Dúvidas frequentes</p>
          <h2 className="mt-5 text-display-lg font-semibold">
            Tudo o que você <span className="serif-accent text-brand">precisa saber.</span>
          </h2>
          <p className="mt-6 text-lg text-ink-soft">Não encontrou sua resposta? Nossa equipe responde rapidinho.</p>
          <WhatsLink source="faq" message="Olá! Tenho uma dúvida sobre os colchões da Exclusive." className="btn-dark mt-8">
            Perguntar no WhatsApp
          </WhatsLink>
        </Reveal>

        <Reveal delay={100}>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {faqs.map((f, i) => (
              <details key={f.q} className="group py-2" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/12 transition group-open:rotate-45 group-open:border-brand group-open:bg-brand group-open:text-white">
                    <span className="absolute h-[1.5px] w-3.5 bg-current" />
                    <span className="absolute h-3.5 w-[1.5px] bg-current" />
                  </span>
                </summary>
                <p className="pb-6 pr-12 leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }),
        }}
      />
    </section>
  );
}

/* ---------------------------------- Footer ---------------------------------- */

export function Footer() {
  return (
    <footer className="bg-ink pb-32 pt-12 text-white/70 md:pb-12 md:pt-20">
      <div className="container">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 flex items-center gap-5 md:col-span-2 md:block lg:col-span-1">
            <a href="#topo" className="inline-block shrink-0 text-white" aria-label="Voltar ao topo">
              <Logo className="h-12 w-auto md:h-16" />
            </a>
            <p className="text-[0.8rem] leading-relaxed md:mt-6 md:max-w-xs md:text-sm">
              Loja especializada Ortobom em Parnaíba-PI, com atendimento personalizado.
            </p>
          </div>
          <div className="hidden lg:block">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Navegue</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a className="hover:text-white" href="#colchoes">Colchões</a></li>
              <li><a className="hover:text-white" href="#ideal">Colchão ideal</a></li>
              <li><a className="hover:text-white" href="#diferenciais">Por que a Exclusive</a></li>
              <li><a className="hover:text-white" href="#duvidas">Dúvidas</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white md:text-xs">Loja</h3>
            <address className="mt-3 space-y-2 text-[0.8rem] leading-snug not-italic md:mt-5 md:space-y-3 md:text-sm">
              <p>
                {site.address.street}
                <br />
                {site.address.district}, {site.address.city}
              </p>
              {site.hours.map((h) => (
                <p key={h.days}>
                  {h.days}: {h.time}
                </p>
              ))}
            </address>
          </div>
          <div>
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white md:text-xs">Contato</h3>
            <ul className="mt-3 space-y-2.5 text-[0.8rem] md:mt-5 md:space-y-3 md:text-sm">
              <li>
                <WhatsLink source="footer" className="inline-flex items-center gap-2 hover:text-white">
                  <WhatsIcon className="h-4 w-4 shrink-0" /> {site.whatsappDisplay}
                </WhatsLink>
              </li>
              <li>
                <a className="inline-flex items-center gap-2 hover:text-white" href={site.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon className="h-4 w-4 shrink-0" /> Instagram
                </a>
              </li>
              <li>
                <a className="inline-flex items-center gap-2 hover:text-white" href={site.mapsDirections} target="_blank" rel="noopener noreferrer">
                  <MapPin className="h-4 w-4 shrink-0" /> Como chegar
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-1.5 border-t border-white/10 pt-6 text-[0.7rem] leading-relaxed text-white/45 md:mt-16 md:flex-row md:justify-between md:gap-3 md:pt-8 md:text-xs">
          <p>© {new Date().getFullYear()} Exclusive Colchões Ortobom · Parnaíba-PI</p>
          <p>Ortobom é marca registrada. Imagens meramente ilustrativas.</p>
        </div>
      </div>
    </footer>
  );
}

const items = [
  'Molas ensacadas',
  'Colchões ortopédicos',
  'Tecnologia No Turn',
  'Até 10x sem juros',
  'Entrega em Parnaíba e região',
  'Atendimento personalizado',
  'Garantia oficial Ortobom',
  'Bases, cabeceiras e travesseiros',
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-ink/[0.06] bg-ink py-5 text-white" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-[0.95rem] font-medium tracking-tight text-white/85">
            {t}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

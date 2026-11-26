import { asset } from './site';

export type Category = 'molas' | 'espuma';

export type Product = {
  id: string;
  name: string;
  category: Category;
  tech: string;
  /** Altura do colchão, em cm (catálogo comercial Ortobom). */
  height: number;
  /** 1 = muito macio · 5 = muito firme (sensação aproximada) */
  firmness: number;
  firmnessLabel: string;
  badge?: string;
  tagline: string;
  description: string;
  highlights: string[];
  idealFor: string[];
  images: string[];
  /** usado pelo quiz */
  traits: { cool?: boolean; couple?: boolean; spine?: boolean; value?: boolean; plush?: boolean };
};

const img = (id: string, n: number) => Array.from({ length: n }, (_, i) => asset(`premium/${id}-${i + 1}.webp`));

/** Linha Premium Ortobom vendida pela Exclusive — 5 anos de garantia. */
export const WARRANTY_YEARS = 5;

export const sizes = ['Solteiro', 'Solteirão', 'Casal', 'Queen', 'King'];

export const products: Product[] = [
  {
    id: 'exclusive-gel',
    name: 'Exclusive Gel',
    category: 'molas',
    tech: 'Molas ensacadas',
    height: 34,
    firmness: 3,
    firmnessLabel: 'Equilibrado',
    badge: 'Pillow Top Gel',
    tagline: 'Um colchão imponente, fresco e acolhedor.',
    description:
      'Um colchão imponente com bordado em matelassê em espuma macia, que eleva a sensação de conforto e aconchego. O Pillow Top Touch em espuma viscoelástica com gel tem células de memória que moldam o formato do corpo, e o gel deixa o colchão mais fresco. A espuma extra firme e a dupla camada de espuma firme entregam mais sustentação e durabilidade.',
    highlights: [
      'Pillow Top Touch em espuma viscoelástica com gel',
      'Molas Superpocket ensacadas individualmente',
      'Dupla camada de espuma firme selada',
      'Tecido antiderrapante na base',
    ],
    idealFor: ['Casais', 'Quem sente calor à noite'],
    images: [asset('premium/exclusive-gel-2.webp'), asset('premium/exclusive-gel-3.webp')],
    traits: { cool: true, couple: true, plush: true },
  },
  {
    id: 'gold-ultragel',
    name: 'Gold Ultragel',
    category: 'molas',
    tech: 'Molas ensacadas',
    height: 32,
    firmness: 3.5,
    firmnessLabel: 'Firme com toque macio',
    badge: 'Ultragel',
    tagline: 'Sofisticação dourada com frescor a noite toda.',
    description:
      'Acabamento sofisticado em tons dourados, com Pillow Top bordado e camada de conforto em espuma Ultragel termorreguladora, que proporciona sensação de frescor. As molas Superpocket ensacadas individualmente acompanham as curvas do corpo e reduzem a transferência de movimento. Sistema No Turn: não precisa virar o colchão.',
    highlights: [
      'Camada de conforto em espuma Ultragel termorreguladora',
      'Molas Superpocket ensacadas individualmente',
      'Pillow Top com bordado sofisticado',
      'Sistema No Turn',
    ],
    idealFor: ['Casais', 'Quem sente calor à noite'],
    images: img('gold-ultragel', 3),
    traits: { cool: true, couple: true, spine: true },
  },
  {
    id: 'exclusive-sleep',
    name: 'Exclusive Sleep',
    category: 'molas',
    tech: 'Molas ensacadas + espuma HR',
    height: 32,
    firmness: 4,
    firmnessLabel: 'Firme',
    badge: 'Espuma HR',
    tagline: 'Postura correta e conforto individualizado.',
    description:
      'Bordado em matelassê em manta acrílica e tecido em malha de alta gramatura, que elevam a maciez e a vida útil do colchão. A espuma HR (High Resilience) promove melhor adequação da coluna, aliviando dores e garantindo melhor postura durante o sono. As molas Superpocket ensacadas moldam as curvas do corpo.',
    highlights: [
      'Camada de conforto em espuma HR (High Resilience)',
      'Molas Superpocket ensacadas individualmente',
      'Malha de alta gramatura com toque suave',
      'Sistema No Turn',
    ],
    idealFor: ['Quem sente dores nas costas', 'Casais'],
    images: img('exclusive-sleep', 2),
    traits: { spine: true, couple: true, value: true },
  },
  {
    id: 'new-freedom',
    name: 'New Freedom',
    category: 'molas',
    tech: 'Molas ensacadas + Pillow Top',
    height: 32,
    firmness: 2.5,
    firmnessLabel: 'Macio e acolhedor',
    badge: 'Pillow Top Visco',
    tagline: 'Qualidade, beleza e conforto privilegiado.',
    description:
      'A combinação de molas Superpocket ensacadas individualmente, Pillow Top com espuma viscoelástica (tecnologia desenvolvida pela NASA) e tecido em malha super soft. As molas reduzem a vibração em toda a superfície e o Pillow Top proporciona uma acomodação perfeita para um repouso restaurador. Design sofisticado e sistema No Turn.',
    highlights: [
      'Pillow Top em espuma viscoelástica',
      'Molas Superpocket ensacadas individualmente',
      'Camada de sustentação em espuma D33',
      'Malha com toque super soft',
    ],
    idealFor: ['Quem gosta de colchão macio', 'Casais'],
    images: img('new-freedom', 1),
    traits: { plush: true, couple: true },
  },
  {
    id: 'exclusive-foam',
    name: 'Exclusive Foam',
    category: 'espuma',
    tech: 'Espuma HR',
    height: 30,
    firmness: 4,
    firmnessLabel: 'Firme',
    badge: 'Sem molas',
    tagline: 'Design moderno e robusto, suporte na medida.',
    description:
      'Design moderno e robusto, com espuma HR (High Resilience), uma espuma de alta tecnologia e elasticidade que oferece melhor suporte nos pontos de pressão do corpo. O tecido em malha é elegante e leve, com toque suave, e o bordado em matelassê com manta acrílica e espuma extra firme entrega maciez, sustentação e durabilidade.',
    highlights: [
      'Espuma HR (High Resilience)',
      'Espuma certificada firme 100% poliuretano',
      'Bordado em matelassê com manta acrílica',
      'Sistema No Turn',
    ],
    idealFor: ['Quem prefere colchão de espuma', 'Quem busca firmeza'],
    images: img('exclusive-foam', 3),
    traits: { spine: true, value: true },
  },
];

export const categories: { id: 'todos' | Category; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'molas', label: 'Molas ensacadas' },
  { id: 'espuma', label: 'Espuma' },
];

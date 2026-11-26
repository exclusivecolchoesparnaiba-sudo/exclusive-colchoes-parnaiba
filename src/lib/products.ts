export type Category = 'molas' | 'hibrido' | 'espuma';

export type Product = {
  id: string;
  name: string;
  category: Category;
  tech: string;
  /** 1 = muito macio · 5 = muito firme */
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

import { asset } from './site';

const img = (id: string, n: number) => Array.from({ length: n }, (_, i) => asset(`produtos/${id}-${i + 1}.webp`));

export const products: Product[] = [
  {
    id: 'orion',
    name: 'Orion',
    category: 'molas',
    tech: 'Molas ensacadas',
    firmness: 3,
    firmnessLabel: 'Equilibrado',
    badge: 'Premium',
    tagline: 'Inspirado na constelação mais brilhante do céu.',
    description:
      'Para quem divide a cama e quer descanso de verdade. O Orion junta conforto, suporte e durabilidade: molas ensacadas individualmente reduzem o “balanço” quando um se mexe, e o bordado com espuma Hipermacia Gel cria uma superfície fresca e acolhedora.',
    highlights: [
      'Molas ensacadas individualmente',
      'Bordado com espuma Hipermacia Gel',
      'Malha de alta gramatura, toque aveludado',
      'Silencioso e com ótima absorção de impacto',
    ],
    idealFor: ['Casais', 'Quem sente calor à noite'],
    images: img('orion', 4),
    traits: { cool: true, couple: true },
  },
  {
    id: 'bellona',
    name: 'Bellona',
    category: 'molas',
    tech: 'Molas ensacadas + viscoelástico',
    firmness: 3,
    firmnessLabel: 'Equilibrado',
    badge: 'Clássico de luxo',
    tagline: 'Requinte e sofisticação em cada detalhe.',
    description:
      'Um clássico entre os colchões de mola, com nobreza em cada detalhe. A espuma viscoelástica com células de memória molda-se ao corpo e alivia pontos de pressão, enquanto as molas superpocket reduzem a transferência de movimento entre o casal.',
    highlights: [
      'Espuma viscoelástica com memória',
      'Molas superpocket ensacadas',
      'Espumas de suporte ultra firme e extra firme',
      'Acabamento de alto padrão',
    ],
    idealFor: ['Casais', 'Alívio de pontos de pressão'],
    images: img('bellona', 4),
    traits: { couple: true, plush: true },
  },
  {
    id: 'absolut-hybrid',
    name: 'Absolut Hybrid',
    category: 'hibrido',
    tech: 'Híbrido · Dupla face',
    firmness: 3,
    firmnessLabel: 'Macio de um lado, firme do outro',
    badge: 'Dois em um',
    tagline: 'Seu descanso, seu jeito.',
    description:
      'Com a exclusiva Tecnologia Dupla Conforto, oferece um lado macio e outro mais firme para você escolher como quer dormir. Combina espuma viscoelástica D33, molas Nanolastic bicônicas e espuma sustentável AG80.',
    highlights: [
      'Tecnologia Dupla Conforto: lado macio e lado firme',
      'Espuma viscoelástica D33',
      'Molas Nanolastic bicônicas',
      'Espuma sustentável AG80',
    ],
    idealFor: ['Quem está em dúvida sobre a firmeza', 'Casais com preferências diferentes'],
    images: img('absolut-hybrid', 3),
    traits: { couple: true, spine: true, plush: true },
  },
  {
    id: 'liberty',
    name: 'Liberty',
    category: 'molas',
    tech: 'Molas superpocket',
    firmness: 2.5,
    firmnessLabel: 'Macio e acolhedor',
    badge: 'Sustentável',
    tagline: 'Sensação de pillow top desde o primeiro uso.',
    description:
      'Molas superpocket ensacadas, espuma HR e acabamento super soft. O tecido Oceancare é feito com fios reciclados de garrafas PET e a malha belga mantém a aparência bonita por mais tempo. Com tecnologia No Turn, não precisa virar.',
    highlights: [
      'Molas superpocket com movimento independente',
      'Tecido Oceancare (fios de PET reciclado)',
      'Malha belga super soft',
      'Tecnologia No Turn',
    ],
    idealFor: ['Quem gosta de colchão macio', 'Quem muda de posição à noite'],
    images: img('liberty', 4),
    traits: { plush: true, couple: true },
  },
  {
    id: 'orthopur',
    name: 'Orthopur',
    category: 'espuma',
    tech: 'Espumas certificadas',
    firmness: 3.5,
    firmnessLabel: 'Firme com toque macio',
    badge: 'Fresh Touch',
    tagline: 'Conforto e frescor contínuo, noite após noite.',
    description:
      'Revestimento em malha Soft Stretch de alta gramatura com tecnologia Fresh Touch e microfuros que mantêm o colchão arejado. Por dentro, viscoelástico que se adapta ao corpo e espumas macia e extra firme para manter o alinhamento postural.',
    highlights: [
      'Tecnologia Fresh Touch',
      'Malha Soft Stretch com microfuros',
      'Espuma viscoelástica',
      'Bordado em espuma Super Soft',
    ],
    idealFor: ['Quem sente calor', 'Alívio de pressão'],
    images: img('orthopur', 4),
    traits: { cool: true, spine: true },
  },
  {
    id: 'pro-saude-superpocket',
    name: 'Pró Saúde Superpocket',
    category: 'molas',
    tech: 'Molas ensacadas',
    firmness: 3,
    firmnessLabel: 'Equilibrado',
    tagline: 'Estabilidade que não incomoda o parceiro.',
    description:
      'Molas superpocket ensacadas individualmente que trabalham de forma independente: não transferem movimento e deixam a cama mais silenciosa. A ventilação interna melhora a passagem de ar, reduzindo umidade e calor.',
    highlights: [
      'Molas superpocket ensacadas',
      'Ventilação interna',
      'Não transfere movimento',
      'Sensação mais fresca em noites quentes',
    ],
    idealFor: ['Casais', 'Ótimo custo-benefício'],
    images: img('pro-saude-superpocket', 4),
    traits: { couple: true, cool: true, value: true },
  },
  {
    id: 'pro-saude-nanolastic',
    name: 'Pró Saúde Nanolastic',
    category: 'molas',
    tech: 'Molas Nanolastic',
    firmness: 3,
    firmnessLabel: 'Equilibrado',
    tagline: 'Inovação e conforto se encontram.',
    description:
      'Molas Nanolastic bicônicas com resistência progressiva ao peso, que se adaptam ao corpo e minimizam os movimentos noturnos. O revestimento atua como isolante térmico, mantendo a temperatura agradável durante toda a noite.',
    highlights: [
      'Molas Nanolastic bicônicas',
      'Resistência progressiva ao peso',
      'Revestimento com isolamento térmico',
      'Design moderno',
    ],
    idealFor: ['Toda a família', 'Ótimo custo-benefício'],
    images: img('pro-saude-nanolastic', 4),
    traits: { value: true, cool: true },
  },
  {
    id: 'pro-forca',
    name: 'Pró Força',
    category: 'espuma',
    tech: 'Espuma HR alta resiliência',
    firmness: 4.5,
    firmnessLabel: 'Firme',
    tagline: 'Firmeza e sustentação para a coluna.',
    description:
      'Núcleo em espuma HR (alta resiliência) que distribui o peso de forma uniforme, com espuma extra firme de alta densidade e ecologicamente sustentável. Malha Soft Stretch com matelassê para um toque agradável e arejado. Tecnologia No Turn.',
    highlights: [
      'Núcleo em espuma HR',
      'Espuma extra firme de alta densidade',
      'Malha Soft Stretch',
      'Tecnologia No Turn',
    ],
    idealFor: ['Quem precisa de firmeza', 'Coluna alinhada'],
    images: img('pro-forca', 4),
    traits: { spine: true, value: true },
  },
  {
    id: 'ortopedico-premium',
    name: 'Ortopédico Premium',
    category: 'espuma',
    tech: 'Espuma ultra firme',
    firmness: 5,
    firmnessLabel: 'Ultra firme',
    badge: 'Ortopédico',
    tagline: 'Um marco de qualidade e suporte.',
    description:
      'Espuma ultra firme de alta performance para suporte excepcional e durabilidade prolongada. Tecido Ecobambu, macio e resistente, e estrutura interna em madeira de reflorestamento tratada contra fungos, cupins e brocas. Tecnologia No Turn.',
    highlights: [
      'Espuma ultra firme de alta performance',
      'Tecido Ecobambu',
      'Madeira de reflorestamento tratada',
      'Tecnologia No Turn',
    ],
    idealFor: ['Quem sente dores nas costas', 'Quem prefere bem firme'],
    images: img('ortopedico-premium', 4),
    traits: { spine: true },
  },
  {
    id: 'pro-saude-extra',
    name: 'Pró Saúde Extra',
    category: 'espuma',
    tech: 'Espuma D33 extra firme',
    firmness: 4,
    firmnessLabel: 'Firme',
    tagline: 'Um convite diário ao cuidado com você.',
    description:
      'Lâmina de espuma extra firme D33, certificada 100% em poliuretano, com bordado em matelassê preenchido com espuma D20 para um toque macio sem perder a firmeza. Tecido antiderrapante na parte inferior para mais estabilidade.',
    highlights: [
      'Espuma extra firme D33 certificada',
      'Matelassê com espuma D20',
      'Tecido antiderrapante na base',
      'Acabamento elegante',
    ],
    idealFor: ['Alinhamento postural', 'Ótimo custo-benefício'],
    images: img('pro-saude-extra', 4),
    traits: { spine: true, value: true },
  },
  {
    id: 'pro-saude-ortopedico',
    name: 'Pró Saúde Ortopédico',
    category: 'espuma',
    tech: 'Espuma firme selada',
    firmness: 4,
    firmnessLabel: 'Firme',
    tagline: 'Estrutura firme e aconchegante.',
    description:
      'Camada extra de espuma Firme Selada 100% poliuretano, desenvolvida para o alinhamento correto da coluna. Tecido bordado em matelassê com toque suave e tratamento antibacteriano para mais higiene e durabilidade.',
    highlights: [
      'Espuma Firme Selada 100% PU',
      'Tratamento antibacteriano',
      'Bordado em matelassê',
      'Alinhamento da coluna',
    ],
    idealFor: ['Quem busca firmeza', 'Ótimo custo-benefício'],
    images: img('pro-saude-ortopedico', 4),
    traits: { spine: true, value: true },
  },
];

export const categories: { id: 'todos' | Category | 'firmes'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'molas', label: 'Molas' },
  { id: 'hibrido', label: 'Híbrido' },
  { id: 'espuma', label: 'Espuma' },
  { id: 'firmes', label: 'Mais firmes' },
];

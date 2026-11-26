/**
 * Dados centrais da loja. Altere aqui e o site inteiro é atualizado.
 */
export const site = {
  name: 'Exclusive Colchões Ortobom',
  shortName: 'Exclusive Colchões',
  city: 'Parnaíba',
  state: 'PI',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://exclusive-colchoes-parnaiba.vercel.app',

  /** WhatsApp de vendas (somente dígitos, com DDI 55 + DDD). Fonte: banner da fachada da loja. */
  whatsapp: '5586999757814',
  whatsappDisplay: '(86) 9 9975-7814',

  /** Telefone listado no Google Meu Negócio. */
  phone: '+5586995048663',
  phoneDisplay: '(86) 9 9504-8663',

  address: {
    street: 'Av. São Sebastião, 4358',
    district: 'Frei Higino',
    city: 'Parnaíba',
    state: 'PI',
    zip: '64207-005',
    full: 'Av. São Sebastião, 4358 – Frei Higino, Parnaíba – PI, 64207-005',
  },
  geo: { lat: -2.9103917, lng: -41.7416 },

  hours: [
    { days: 'Segunda a sexta', time: '08h às 18h' },
    { days: 'Sábado', time: '08h às 12h' },
  ],
  hoursSchema: ['Mo-Fr 08:00-18:00', 'Sa 08:00-12:00'],

  googleRating: '5,0',
  googleUrl: 'https://share.google/NdyyL8XpK7ARcAJew',
  mapsDirections:
    'https://www.google.com/maps/dir/?api=1&destination=Exclusive+Colch%C3%B5es+Ortobom%2C+Av.+S%C3%A3o+Sebasti%C3%A3o%2C+4358%2C+Parna%C3%ADba+-+PI',
  mapsEmbed:
    'https://www.google.com/maps?q=Exclusive+Colch%C3%B5es+Ortobom,+Av.+S%C3%A3o+Sebasti%C3%A3o,+4358+-+Frei+Higino,+Parna%C3%ADba+-+PI&z=16&output=embed',

  instagram: 'https://www.instagram.com/exclusivecolchoesparnaiba/',
  instagramHandle: '@exclusivecolchoesparnaiba',
} as const;

/** Imagens hospedadas no Supabase Storage (bucket público "site"). */
export const ASSET_BASE =
  process.env.NEXT_PUBLIC_ASSET_BASE || 'https://astuwzbfmqjmhcxwdwkc.supabase.co/storage/v1/object/public/site';
export const asset = (path: string) => `${ASSET_BASE}/${path.replace(/^\//, '')}`;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultMessage =
  'Olá! Vim pelo site da Exclusive Colchões Ortobom e gostaria de atendimento para escolher meu colchão. 😊';

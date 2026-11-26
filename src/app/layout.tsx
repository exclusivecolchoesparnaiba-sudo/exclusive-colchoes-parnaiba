import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter-tight';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { site, asset } from '@/lib/site';
import { products } from '@/lib/products';

const title = 'Exclusive Colchões Ortobom Parnaíba | Loja especializada Ortobom';
const description =
  'Loja especializada Ortobom em Parnaíba-PI. Linha premium de colchões Ortobom com 5 anos de garantia, molas ensacadas e espuma HR, atendimento consultivo, até 10x sem juros e entrega em Parnaíba e região. Fale no WhatsApp.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    'colchão Parnaíba',
    'Ortobom Parnaíba',
    'loja de colchões Parnaíba',
    'colchão Exclusive Gel',
    'colchão Gold Ultragel',
    'colchão Ortobom 5 anos de garantia',
    'colchão molas ensacadas',
    'cama box Parnaíba',
    'Exclusive Colchões',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: site.url,
    siteName: site.name,
    title,
    description,
    images: [{ url: asset('og-premium.jpg'), width: 1200, height: 630, alt: 'Exclusive Colchões Ortobom Parnaíba' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [asset('og-premium.jpg')] },
  robots: { index: true, follow: true },
  icons: { icon: asset('icon.png'), apple: asset('apple-icon.png') },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#FBF9F5',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FurnitureStore',
  '@id': `${site.url}/#loja`,
  name: site.name,
  description,
  url: site.url,
  image: asset('site/fachada.webp'),
  logo: asset('logo.svg'),
  telephone: site.phone,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: 'BR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  openingHours: site.hoursSchema,
  sameAs: [site.instagram],
  brand: { '@type': 'Brand', name: 'Ortobom' },
  makesOffer: products.map((p) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Product', name: `Colchão Ortobom ${p.name}`, brand: 'Ortobom' },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Analytics />
      </body>
    </html>
  );
}

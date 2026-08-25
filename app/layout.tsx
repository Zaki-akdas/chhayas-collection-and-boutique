import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import { business, seo } from '@/lib/site';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const body = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://chhayas-boutique.demo'),
  title: { default: seo.title, template: '%s | Chhayas Collection And Boutique' },
  description: seo.description,
  keywords: seo.keywords as unknown as string[],
  applicationName: business.name,
  authors: [{ name: business.name }],
  creator: business.name,
  publisher: business.name,
  formatDetection: { telephone: true, address: true, email: false },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: business.name,
    title: seo.title,
    description: seo.description,
    images: [{ url: seo.ogImage, width: 768, height: 1376, alt: business.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  category: 'fashion',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F1E8' },
    { media: '(prefers-color-scheme: dark)', color: '#241020' },
  ],
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ClothingStore', 'Boutique'],
  '@id': 'https://chhayas-boutique.demo/#business',
  name: business.name,
  description: seo.description,
  image: seo.ogImage,
  url: 'https://chhayas-boutique.demo/',
  telephone: business.phoneDisplay,
  priceRange: undefined,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${business.address.line1}, ${business.address.line2}`,
    addressLocality: business.address.line3,
    addressRegion: business.address.state,
    postalCode: business.address.postalCode,
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'City',
    name: 'Bhopal',
  },
  geo: undefined, // populate lat/long once the exact pin is confirmed
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: business.rating,
    reviewCount: business.reviewCount,
    bestRating: 5,
    worstRating: 1,
  },
  // openingHoursSpecification intentionally omitted — hours not yet verified
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <head>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="bg-ivory text-chocolate antialiased selection:bg-plum selection:text-ivory">
        <a
          href="#collections"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-plum focus:px-5 focus:py-3 focus:text-xs focus:tracking-editorial focus:text-ivory"
        >
          Skip to collections
        </a>
        {children}
      </body>
    </html>
  );
}

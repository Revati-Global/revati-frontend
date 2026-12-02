import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#645394',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://revatiglobal.com'),
  title: {
    default: 'Revati Global | Industrial Thermal & HVAC Engineering Solutions',
    template: '%s | Revati Global',
  },
  description:
    'Modern Engineering. Reliable Solutions. Premium industrial process heating, commercial heat pumps, precision cleanroom HVAC, and turnkey mechanical piping systems.',
  keywords: [
    'industrial heat pumps',
    'cleanroom HVAC',
    'commercial water heating',
    'process heating India',
    'thermal energy efficiency',
    'turnkey piping systems',
    'Revati Global',
  ],
  authors: [{ name: 'Revati Global Engineering Team' }],
  creator: 'Revati Global',
  publisher: 'Revati Global',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Revati Global',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon.png', type: 'image/png', sizes: '64x64' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://revatiglobal.com',
    siteName: 'Revati Global',
    title: 'Revati Global | Modern Engineering. Reliable Solutions.',
    description:
      'Industrial process heating, high-temperature heat pumps, cleanroom HVAC, and turnkey mechanical piping solutions.',
    images: [
      {
        url: '/brand/logo-full.png',
        width: 1200,
        height: 630,
        alt: 'Revati Global - Modern Engineering',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Revati Global | Modern Engineering. Reliable Solutions.',
    description: 'Industrial process heating, heat pumps, and cleanroom HVAC solutions.',
    images: ['/brand/logo-full.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EngineeringService',
    name: 'Revati Global',
    url: 'https://revatiglobal.com',
    logo: 'https://revatiglobal.com/brand/logo-full.png',
    description:
      'Industrial process heating, commercial heat pumps, precision cleanroom HVAC, and turnkey mechanical piping engineering solutions.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '37, Kabi Sukanta Sarani Road, 37/E',
      addressLocality: 'North Dumdum',
      addressRegion: 'West Bengal',
      postalCode: '700051',
      addressCountry: 'India',
    },
    telephone: '+91 62079 28912',
    email: 'info@revatiglobal.com',
    sameAs: ['https://linkedin.com/company/revatiglobal'],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#35313B] selection:bg-[#645394] selection:text-white overflow-x-clip">
        <Header />
        <main className="flex-1 min-w-0">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileBottomNav />
      </body>
    </html>
  );
}

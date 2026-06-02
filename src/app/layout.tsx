import type { Metadata, Viewport } from 'next';
import { Syne, DM_Sans } from 'next/font/google';
import '@/styles/globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/ui/FloatingCTA';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { PageTransition } from '@/components/ui/PageTransition';

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nexusdigital.in'),
  title: {
    default: 'NEXUS Digital Agency — Premium Web, Mobile & Marketing Solutions',
    template: '%s | NEXUS Digital Agency',
  },
  description:
    'NEXUS is a premium digital agency in Pimpri-Chinchwad, Pune. We build high-performance websites, mobile apps, ecommerce stores, and digital marketing campaigns that drive measurable growth.',
  keywords: [
    'digital agency pune',
    'web development pimpri chinchwad',
    'shopify development india',
    'next.js agency',
    'mobile app development pune',
    'seo company pune',
    'google ads agency',
    'wordpress development',
    'ecommerce development',
    'digital marketing maharashtra',
  ],
  authors: [{ name: 'NEXUS Digital Agency', url: 'https://nexusdigital.in' }],
  creator: 'NEXUS Digital Agency',
  publisher: 'NEXUS Digital Agency',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://nexusdigital.in',
    siteName: 'NEXUS Digital Agency',
    title: 'NEXUS Digital Agency — Premium Web, Mobile & Marketing Solutions',
    description: 'Premium digital agency in Pune delivering exceptional web, mobile & marketing results.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'NEXUS Digital Agency' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEXUS Digital Agency',
    description: 'Premium digital agency in Pune delivering exceptional web, mobile & marketing results.',
    images: ['/og-image.jpg'],
    creator: '@nexusdigital',
  },
  alternates: { canonical: 'https://nexusdigital.in' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0a0b',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} w-full overflow-x-hidden`}>
      <body className="w-full bg-[var(--c-bg)] text-[var(--c-text)] font-dm antialiased overflow-x-hidden">
        <CustomCursor />
        <Navbar />
        <PageTransition>
          <main className="w-full min-h-screen">{children}</main>
        </PageTransition>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}

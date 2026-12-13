import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import AnimatedCursor from '@/components/ui/AnimatedCursor';

const inter = localFont({src: './fonts/GeistVF.woff', display: 'swap', variable: '--font-inter', weight: '100 900'});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://prime-detail-premium-car-detailing-delta.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Prime Detail | Premium Automotive Detailing & Ceramic Coating',
    template: '%s | Prime Detail',
  },
  description: 'Premium automotive detailing since 2009. Paint correction, ceramic coating, PPF installation. Obsessive craftsmanship. Lasting protection. Dallas, TX.',
  keywords: ['auto detailing', 'ceramic coating', 'paint correction', 'PPF', 'car detailing Dallas', 'vehicle protection'],
  authors: [{ name: 'Prime Detail' }],
  creator: 'Prime Detail',
  publisher: 'Prime Detail',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Prime Detail',
    title: 'Prime Detail | Premium Automotive Detailing & Ceramic Coating',
    description: 'Premium automotive detailing since 2009. Paint correction, ceramic coating, PPF installation. Obsessive craftsmanship. Lasting protection.',
    images: [
      {
        url: '/images/editorial/ferrari.jpg',
        alt: 'Prime Detail - Premium Automotive Detailing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prime Detail | Premium Automotive Detailing',
    description: 'Premium automotive detailing since 2009. Paint correction, ceramic coating, PPF installation.',
    images: ['/images/editorial/ferrari.jpg'],
  },

};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="material-background text-white min-h-screen">
        {children}
        <AnimatedCursor />
      </body>
    </html>
  );
}

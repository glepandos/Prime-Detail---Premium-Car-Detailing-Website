import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import AnimatedCursor from '@/components/ui/AnimatedCursor';

const inter = localFont({src: './fonts/GeistVF.woff', display: 'swap', variable: '--font-inter', weight: '100 900'});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://prime-detail-premium-car-detailing-delta.vercel.app';

const title = 'Prime Detail — детейлинг, полировка и защита автомобиля';
const description = 'Бережный уход за автомобилем: полировка кузова, керамические покрытия и защитная плёнка. Внимание к каждой детали.';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {default: title, template: '%s | Prime Detail'},
  description,
  keywords: ['детейлинг', 'полировка кузова', 'керамическое покрытие', 'защитная плёнка'],
  robots: 'index, follow',
  openGraph: {type: 'website', locale: 'ru_RU', url: siteUrl, siteName: 'Prime Detail', title, description, images: [{url: '/images/editorial/ferrari.jpg', alt: 'Уход за автомобилем Prime Detail'}]},
  twitter: {card: 'summary_large_image', title, description, images: ['/images/editorial/ferrari.jpg']},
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
    <html lang="ru" className={`${inter.variable} antialiased`}>
      <body className="material-background text-white min-h-screen">
        {children}
        <AnimatedCursor />
        <ScrollReveal />
      </body>
    </html>
  );
}

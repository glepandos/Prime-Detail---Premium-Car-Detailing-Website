import { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  return [{url: process.env.NEXT_PUBLIC_SITE_URL || 'https://prime-detail-premium-car-detailing-delta.vercel.app', changeFrequency: 'monthly', priority: 1}];
}

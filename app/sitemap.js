import { properties } from '@/data/properties';

export default function sitemap() {
  const base = 'https://bluebrickrealty.in';
  const staticPages = ['', '/listings', '/investment', '/about', '/contact'].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : 0.8,
  }));

  const propertyPages = properties.map((p) => ({
    url: `${base}/listings/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticPages, ...propertyPages];
}
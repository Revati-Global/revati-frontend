import { MetadataRoute } from 'next';
import { getSolutions, getProducts, getProjects, getBlogs } from '@/lib/api';

export const revalidate = 3600;

function safeDate(value?: string): Date {
  if (!value) return new Date();
  const d = new Date(value);
  return isNaN(d.getTime()) ? new Date() : d;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://revatiglobal.com';

  const [solutions, products, projects, blogs] = await Promise.all([
    getSolutions(),
    getProducts(),
    getProjects(),
    getBlogs()
  ]);

  const staticPages = [
    '',
    '/about',
    '/solutions',
    '/products',
    '/applications',
    '/projects',
    '/downloads',
    '/blog',
    '/contact',
    '/privacy',
    '/terms'
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? ('daily' as const) : ('monthly' as const),
    priority: route === '' ? 1.0 : 0.8,
  }));

  const solutionPages = solutions
    .filter(s => s.slug)
    .map(s => ({
      url: `${baseUrl}/solutions/${encodeURIComponent(s.slug)}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }));

  const productPages = products
    .filter(p => p.slug)
    .map(p => ({
      url: `${baseUrl}/products/${encodeURIComponent(p.slug)}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }));

  const projectPages = projects
    .filter(pr => pr.slug)
    .map(pr => ({
      url: `${baseUrl}/projects/${encodeURIComponent(pr.slug)}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  const blogPages = blogs
    .filter(b => b.slug)
    .map(b => ({
      url: `${baseUrl}/blog/${encodeURIComponent(b.slug)}`,
      lastModified: safeDate(b.published_at),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  return [...staticPages, ...solutionPages, ...productPages, ...projectPages, ...blogPages];
}

import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${siteUrl}/projects`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...projects
      .filter((p) => !p.slug.includes('TODO'))
      .map((p) => ({
        url: `${siteUrl}/projects/${p.slug}`,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
  ];
}

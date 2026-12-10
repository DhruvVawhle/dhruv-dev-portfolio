import type { MetadataRoute } from 'next';
import { PROJECTS } from '../data/portfolioData';
import { getSiteUrl, SITE_LAST_MODIFIED } from '../lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date(SITE_LAST_MODIFIED);

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...PROJECTS.map((project) => ({
      url: `${siteUrl}/projects/${project.id}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
  ];
}

import { THEME_CATALOG } from '@/lib/tierConfig';

const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://invitewithflux.vercel.app').replace(/\/$/, '');

export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/fitur`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ketentuan`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const demoRoutes = THEME_CATALOG.map((theme) => ({
    url: `${baseUrl}${theme.demoSlug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...demoRoutes];
}

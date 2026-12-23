const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://invitewithflux.vercel.app').replace(/\/$/, '');

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/fitur', '/demo-'],
        disallow: ['/dashboard/', '/login', '/edit/', '/onboarding/', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

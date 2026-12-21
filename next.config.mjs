/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
      allowedOrigins: [
        'localhost:3000',
        '*.run.app',
        '*.vercel.app',
        'invitewithflux.vercel.app',
      ],
    },
  },
  // === PERBAIKAN DEV INDICATORS ===
  devIndicators: {
    appIsrStatus: true,
    buildActivity: true,
    buildActivityPosition: 'top-left', // Pastikan tulisannya benar
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
import type { NextConfig } from 'next';

const appOriginHost = (() => {
  const raw = process.env.APP_URL;
  if (!raw) return null;
  try {
    return new URL(raw).hostname;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '**.run.app',
    '**.proxy.googlers.com',
    '**.usercontent.goog',
    '127.0.0.1',
    '0.0.0.0',
    ...(appOriginHost ? [appOriginHost] : []),
  ],
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'motion', 'gsap'],
  },
  async redirects() {
    return [
      {
        source: '/resume.pdf',
        destination: '/assets/aistudio/Dhruv_Vawhle_Resume_29-11-2026_155a5042.pdf',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, stale-while-revalidate=31536000',
          },
        ],
      },
    ];
  },
  poweredByHeader: false,
  compress: true,
  agentRules: false,
};

export default nextConfig;

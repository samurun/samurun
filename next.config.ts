import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    // lucide-react is already optimized by default
    optimizePackageImports: ['@radix-ui/react-icons'],
  },
  images: {
    remotePatterns: [
      // Spotify album art (footer player)
      { hostname: 'i.scdn.co' },
    ],
  },
  // Removed pages go back home (/hiking is a live page again)
  async redirects() {
    return [
      { source: '/projects/:path*', destination: '/#projects', permanent: true },
      ...['labs', 'music', 'activities'].map((page) => ({
        source: `/${page}/:path*`,
        destination: '/',
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;

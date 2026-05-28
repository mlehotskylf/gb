/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.format-assets.com',
      },
      {
        protocol: 'https',
        hostname: 'format.creatorcdn.com',
      },
    ],
  },
  async redirects() {
    return [
      // Old site URLs that Google is crawling and getting 404s
      { source: '/any-type-of-safes', destination: '/services/safes', permanent: true },
      { source: '/home', destination: '/', permanent: true },
      { source: '/12884870-contact', destination: '/contact', permanent: true },
      { source: '/panic-and-safe-rooms', destination: '/services/panic-safe-rooms', permanent: true },
      { source: '/bank-liquidation', destination: '/services/bank-liquidation', permanent: true },
      { source: '/bulletproof-glass', destination: '/services/bulletproof-glass', permanent: true },
      { source: '/called', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;

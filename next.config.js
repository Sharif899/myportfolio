/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    ],
    formats: ['image/webp'],
    deviceSizes: [640, 828, 1200],
    imageSizes: [64, 96, 128, 256],
    minimumCacheTTL: 2678400,
  },
}

module.exports = nextConfig

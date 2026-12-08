/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the Next.js floating indicator / insight alert hidden in development.
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig

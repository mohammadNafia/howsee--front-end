/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'prod.spline.design',
      },
    ],
  },
  // #region agent log
  // Temporarily simplified webpack config to test if it's causing chunk issues
  // #endregion
  webpack: (config, { isServer }) => {
    // Handle Spline package which may have issues with webpack
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
  // #region agent log
  // Temporarily removed transpilePackages to test if it's causing chunk issues
  // #endregion
  // transpilePackages: ['@splinetool/react-spline'],
  // Turbopack config for Next.js 16
  turbopack: {},
}

module.exports = nextConfig


/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || ".next",
  typescript: {
    ignoreBuildErrors: true,
  },

  // onDemandEntries: {
  //   maxInactiveAge: 60 * 60 * 1000,
  //   pagesBufferLength: 5,
  // },
  turbopack: {},
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "images.pixabay.com",
      },
      {
        protocol: "https",
        hostname: "img.rocket.new",
      },
    ],
  },
  // Removed broken redirect to /hero-gateway

  webpack(config: any) {
    config.resolve.alias = {
      ...config.resolve.alias,
      "pako/lib/zlib/constants.js": "pako/lib/zlib/constants.js",
      "pako/lib/zlib/deflate.js": "pako/lib/zlib/deflate.js",
      "pako/lib/zlib/inflate.js": "pako/lib/zlib/inflate.js",
      "pako/lib/zlib/zstream.js": "pako/lib/zlib/zstream.js",
    };
  // Removed dhiwise loader for better performance

    return config;
  },
};

export default nextConfig;

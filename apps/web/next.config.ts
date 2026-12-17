import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  transpilePackages: ["@repo/ui"],
  // Note: Turbopack is enabled by default in Next.js 16
  // No explicit turbopack configuration needed
  // Portfolio and Articles were renamed to Works and Insights.
  async redirects() {
    return [
      { source: "/portfolio", destination: "/works", permanent: true },
      { source: "/portfolio/:slug", destination: "/works/:slug", permanent: true },
      { source: "/articles", destination: "/insights", permanent: true },
      { source: "/articles/:slug", destination: "/insights/:slug", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
};

export default nextConfig;
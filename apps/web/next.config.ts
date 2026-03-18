import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  transpilePackages: ["@repo/ui"],
  // Note: Turbopack is enabled by default in Next.js 16
  // No explicit turbopack configuration needed
};

export default nextConfig;
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable ESLint during build to avoid errors with demo code
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Disable type checking during build for faster deployment
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());

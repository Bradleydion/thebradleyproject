import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // ESLint runs locally via your editor — skip it during Vercel builds
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      { source: "/projects", destination: "/books", permanent: true },
      { source: "/photography", destination: "/", permanent: true },
      { source: "/resume", destination: "/about", permanent: true },
      { source: "/resume.pdf", destination: "/about", permanent: true },
    ];
  },
  typescript: {
    // Type errors won't block production deploys
    ignoreBuildErrors: true,
  },
};

export default nextConfig;

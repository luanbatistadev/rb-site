import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    viewTransition: true,
  },
  async redirects() {
    return [{ source: "/rumo", destination: "/projetos/rumo", permanent: false }];
  },
};

export default nextConfig;

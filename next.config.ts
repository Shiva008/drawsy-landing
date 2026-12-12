import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/:path+.md", destination: "/md/:path+" }];
  },
  images: {
    qualities: [75, 90],
  },
};

export default nextConfig;

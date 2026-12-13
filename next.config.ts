import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      // The same deployment can serve both a Vercel alias and the public domain.
      {
        source: "/:path*",
        has: [{ type: "host", value: ".+\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/.well-known/apple-developer-merchantid-domain-association",
        headers: [{ key: "Content-Type", value: "text/plain" }],
      },
      {
        source: "/:area(api/auth|api/billing|billing|checkout|account|profile|auth|login|signup|forgot-password|reset-password)/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/price", destination: "/pricing", permanent: true },
      { source: "/plans", destination: "/pricing", permanent: true },
      { source: "/download", destination: "/companion", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/account/billing", destination: "/billing", permanent: false },
      { source: "/for-developers", destination: "/use-cases/developers", permanent: true },
      { source: "/connectors", destination: "/#connectors", permanent: true },
      { source: "/connectors.md", destination: "/index.md", permanent: true },
      { source: "/use-cases.md", destination: "/index.md", permanent: true },
      ...["/auth", "/signin", "/sign-in"].map(source => ({
        source, destination: "/login", permanent: false,
      })),
    ];
  },
  async rewrites() {
    return [{ source: "/:path+.md", destination: "/md/:path+" }];
  },
  images: {
    qualities: [75, 90],
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // AVIF first (smallest), WebP fallback; browser picks via Accept header.
    formats: ["image/avif", "image/webp"],
    // Optimized images cached 31 days. Safe: asset() changes the URL when file content changes.
    minimumCacheTTL: 2678400,
    // search omitted so ?v=<hash> from asset() is allowed.
    localPatterns: [{ pathname: "/assets/**" }],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.jsdelivr.net" },
      { protocol: "https", hostname: "img.icons8.com" },
      { protocol: "https", hostname: "play.google.com" },
    ],
  },
  async headers() {
    return [
      {
        // Versioned URLs (?v=<content hash>) never change content: cache forever.
        source: "/:dir(assets|fonts)/:path*",
        has: [{ type: "query", key: "v" }],
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;

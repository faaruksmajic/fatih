import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["backoffice.localhost"],
  async rewrites() {
    if (process.env.NODE_ENV !== "development") return [];
    return { beforeFiles: [{
      source: "/:path((?!api/|_next/|admin/|.*\\.).*)",
      has: [{ type: "host", value: "backoffice\\.localhost" }],
      destination: "/admin/:path",
    }] };
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
    // 75 is the default for everything; 90 is for the hero render, the first thing people see.
    qualities: [75, 90],
  },
  experimental: {
    // The site's root layout sits under [lang] and the admin has its own,
    // so unmatched URLs need a 404 page of their own.
    globalNotFound: true,
  },
};

export default nextConfig;

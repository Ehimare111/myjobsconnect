import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The site has two root layouts, (live) and (saved), so addresses that match no page need their own 404 page.
    globalNotFound: true,
    serverActions: { bodySizeLimit: "6mb" },
  },
};

export default nextConfig;

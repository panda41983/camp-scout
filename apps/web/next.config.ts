import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Unlisted static page in public/drinkluckyglow (not linked from CampScout).
  async rewrites() {
    return [
      { source: "/drinkluckyglow", destination: "/drinkluckyglow/index.html" },
    ];
  },
  async headers() {
    return [
      {
        source: "/drinkluckyglow/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;

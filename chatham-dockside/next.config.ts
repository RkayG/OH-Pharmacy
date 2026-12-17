import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/send-an-appeal",
        destination: "/send-an-appeal.html",
      },
    ];
  },
};

export default nextConfig;

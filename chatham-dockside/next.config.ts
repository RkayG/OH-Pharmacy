import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/send-your-pledge",
        destination: "/send-your-pledge.html",
      },
    ];
  },
};

export default nextConfig;

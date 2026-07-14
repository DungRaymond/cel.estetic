import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "4e570zq8og.ucarecd.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

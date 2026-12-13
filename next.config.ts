import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
    qualities: [75, 90, 92],
  },
};

export default nextConfig;

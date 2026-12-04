import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Backend adalah paket workspace berisi TypeScript mentah, jadi Next yang mengompilasinya.
  transpilePackages: ["@saumamizan/backend"],
};

export default nextConfig;

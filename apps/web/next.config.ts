import type { NextConfig } from "next";
import { resolve } from "node:path";

const nextConfig: NextConfig = {
  devIndicators: false,
  transpilePackages: ["pip-and-pixel"],
  outputFileTracingRoot: resolve(import.meta.dirname, "../.."),
};

export default nextConfig;

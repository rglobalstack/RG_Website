import type { NextConfig } from "next";

// Built as plain HTML files for GitHub Pages (see .github/workflows/deploy.yml).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;

import type { NextConfig } from "next";

// PREVIEW_EXPORT builds a static, relative-path copy of the site for private previews.
const preview = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = preview
  ? { output: "export", assetPrefix: "./", images: { unoptimized: true }, env: { NEXT_PUBLIC_PREVIEW: "1" } }
  : {};

export default nextConfig;

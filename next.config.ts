import type { NextConfig } from "next";

const isGithubPages =
  process.env.GITHUB_ACTIONS === "true" || process.env.STATIC_EXPORT === "true";
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ?? (isGithubPages ? "/athugalpura-osu" : "");

const nextConfig: NextConfig = {
  ...(isGithubPages ? { output: "export" as const } : {}),
  images: {
    unoptimized: true,
  },
  basePath: basePath,
  assetPrefix: basePath ? `${basePath}/` : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  trailingSlash: isGithubPages,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

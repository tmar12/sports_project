import type { NextConfig } from "next";

// GitHub Pages serves the site at https://<user>.github.io/<repo>/, so the
// deploy workflow sets NEXT_BASE_PATH="/<repo>". Locally it stays empty.
const basePath = process.env.NEXT_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Build to plain HTML/CSS/JS in out/ so it can be hosted on GitHub Pages.
  output: "export",
  trailingSlash: true,
  basePath,
  // Not supported with static exports yet; re-enable when moving to a server host.
  cacheComponents: false,
  partialPrefetching: false,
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

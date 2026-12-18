import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static build (`out/`) that can be served from any static host.
  output: "export",
  trailingSlash: true,
  images: {
    // Static exports have no image optimisation server, so photos are
    // resized and compressed by the Unsplash image CDN instead.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  experimental: {
    agentFeedback: true,
  },
  // Cache Components and Partial Prefetching are not yet supported with
  // `output: "export"` (see the "Static Exports" guide in node_modules/next/dist/docs/app/guides),
  // so they stay off while the site is deployed as static files.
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

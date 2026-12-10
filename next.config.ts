import type { NextConfig } from "next";

/**
 * Pure static export: `npm run build` emits a self-contained `out/` folder
 * that can be uploaded to Vercel, Netlify, cPanel or any static host.
 *
 * Note: Cache Components and Partial Prefetching are not supported with
 * `output: "export"` in this Next.js version, so they are intentionally off.
 */
const nextConfig: NextConfig = {
  output: "export",
  // Emit /about/index.html instead of /about.html so every static host
  // (Apache/cPanel, Nginx, Netlify, Vercel) serves clean URLs without rewrites.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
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

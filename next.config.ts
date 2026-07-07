import type { NextConfig } from "next";

const isGithubPages = process.env.NEXT_PUBLIC_BASE_PATH ? true : false;

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files, so export a static build for that
  // target. Local dev and any future Node-hosted deploy (Vercel, etc.) are
  // unaffected since NEXT_PUBLIC_BASE_PATH is unset in those cases.
  ...(isGithubPages && {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH,
    assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH,
    // GitHub Pages resolves /path/index.html for clean URLs more reliably
    // than bare path.html files.
    trailingSlash: true,
  }),
  images: {
    // Static export can't run the Next.js image optimization API route.
    unoptimized: isGithubPages,
    // Section imagery is downloaded to /public/images. Remote patterns are kept
    // as a fallback so any yet-to-be-localised assets still resolve.
    remotePatterns: [
      { protocol: "https", hostname: "gurusiyag.org" },
      { protocol: "https", hostname: "images.the-comforter.org" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;

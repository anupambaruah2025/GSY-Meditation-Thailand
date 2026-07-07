import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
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

import type { MetadataRoute } from "next";
import { withBase } from "@/lib/base-path";

// Required for compatibility with `output: "export"` (GitHub Pages build).
export const dynamic = "force-static";

const SITE_URL = "https://anupambaruah2025.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${SITE_URL}${withBase("/")}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}${withBase("/method-of-meditation")}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}${withBase("/online-initiation")}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}

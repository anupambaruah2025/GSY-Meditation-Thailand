import type { MetadataRoute } from "next";

const SITE_URL = "https://gurusiyag-siddhayoga.org"; // update on deploy

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/method-of-meditation`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/online-initiation`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}

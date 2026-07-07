import type { MetadataRoute } from "next";

const SITE_URL = "https://gurusiyag-siddhayoga.org"; // update on deploy

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

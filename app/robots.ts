import type { MetadataRoute } from "next";
import { withBase } from "@/lib/base-path";

// Required for compatibility with `output: "export"` (GitHub Pages build).
export const dynamic = "force-static";

const SITE_URL = "https://anupambaruah2025.github.io";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}${withBase("/sitemap.xml")}`,
  };
}

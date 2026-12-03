import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

// AI crawlers are allowed (owner, 3 Dec 2026), so one open rule covers everyone.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

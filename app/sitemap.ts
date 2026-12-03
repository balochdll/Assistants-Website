import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { getBlogSitemapEntries } from "@/lib/blog";
import { getAllServicePages } from "@/lib/servicePages";
import { competitors } from "@/content/competitors";

// shortcut: page list is hand-kept; add each new page here as it is built.
export default function sitemap(): MetadataRoute.Sitemap {
  // book-a-call and thank-you are noindex, so not listed
  const pages = [
    "/pricing/", "/how-it-works/", "/contact-us/", "/about-us/", "/services/", "/virtual-assistant-houston/",
    "/ecommerce-virtual-assistant-services/", "/reseller-virtual-assistant-services/", "/virtual-assistant-for-small-business/",
    "/amazon-virtual-assistant-services/", "/virtual-assistant-cost/", "/privacy-policy/", "/terms-and-conditions/",
    "/compare/", "/compare/agency-vs-freelancer-vs-direct-hire/", "/compare/human-va-vs-ai-tools/", "/faq/", "/free-trial/",
    ...getAllServicePages().map((s) => s.path),
    ...competitors.map((c) => `/compare/${c.slug}/`),
  ];
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...getBlogSitemapEntries().map((e) => ({ url: `${SITE_URL}${e.path}`, lastModified: e.lastModified })),
  ];
}

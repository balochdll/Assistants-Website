// Blog content: one JSON file per post in content/blog/ (carried over from WordPress, fact-scrubbed).
// Server-only: reads the files at build time.
import fs from "node:fs";
import path from "node:path";

export type BlogImage = { src: string; width: number; height: number; alt: string };

export type BlogPost = {
  slug: string;
  /** Exact old WordPress path, root-relative with trailing slash, e.g. /va/amazon/some-post/ */
  path: string;
  title: string;
  description: string;
  published: string;
  modified: string;
  topic: TopicSlug;
  /** Service page this post links up to */
  service: string;
  alsoLinksTo: string | null;
  featuredImage: BlogImage | null;
  html: string;
};

export type TopicSlug = "amazon" | "ecommerce" | "resellers" | "real-estate" | "bookkeeping" | "marketing" | "business-support" | "hiring-guides";

export const TOPICS: { slug: TopicSlug; label: string; intro: string; service: string }[] = [
  { slug: "amazon", label: "Amazon", intro: "Guides on using a virtual assistant for Amazon listings, inventory, advertising and account upkeep.", service: "/amazon-virtual-assistant-services/" },
  { slug: "ecommerce", label: "Ecommerce", intro: "Guides on handing ecommerce store work, from Shopify to order handling, to a virtual assistant.", service: "/ecommerce-virtual-assistant-services/" },
  { slug: "resellers", label: "Resellers", intro: "Guides for eBay, Poshmark, Mercari, Whatnot and Etsy sellers on getting help with listing and shop work.", service: "/reseller-virtual-assistant-services/" },
  { slug: "real-estate", label: "Real estate", intro: "Guides on virtual assistants for agents and property managers, including cold calling and transaction support.", service: "/real-estate-virtual-assistant/" },
  { slug: "bookkeeping", label: "Bookkeeping", intro: "Guides on virtual bookkeeping and accounting support for small businesses and online sellers.", service: "/virtual-bookkeeping-assistant-services/" },
  { slug: "marketing", label: "Marketing", intro: "Guides on virtual assistants for SEO, social media, content and digital marketing work.", service: "/digital-marketing-virtual-assistant/" },
  { slug: "business-support", label: "Business support", intro: "Guides on administrative, executive, data entry and cold calling support from a virtual assistant.", service: "/services/" },
  { slug: "hiring-guides", label: "Hiring guides", intro: "Guides on what a virtual assistant does, what to look for and how to work with one.", service: "/services/" },
];

export const POSTS_PER_PAGE = 12;

const SERVICE_LABELS: Record<string, string> = {
  "/virtual-assistant-cost/": "our VA cost guide",
  "/compare/agency-vs-freelancer-vs-direct-hire/": "agency vs freelancer vs direct hire",
  "/compare/human-va-vs-ai-tools/": "human VA vs AI tools",
  "/services/": "all our services",
  "/amazon-virtual-assistant-services/": "Amazon virtual assistant services",
  "/virtual-bookkeeping-assistant-services/": "virtual bookkeeping assistant services",
  "/seo-virtual-assistant/": "SEO virtual assistants",
  "/social-media-virtual-assistant/": "social media virtual assistants",
  "/content-writing-virtual-assistant/": "content writing virtual assistants",
  "/digital-marketing-virtual-assistant/": "digital marketing virtual assistants",
  "/hire-a-shopify-virtual-assistant/": "Shopify virtual assistants",
  "/ecommerce-virtual-assistant-services/": "ecommerce virtual assistant services",
  "/reseller-virtual-assistant-services/": "reseller virtual assistant services",
  "/virtual-assistant-for-small-business/": "virtual assistants for small business",
  "/etsy-virtual-assistant-services/": "Etsy virtual assistant services",
  "/ebay-virtual-assistant-services/": "eBay virtual assistant services",
  "/poshmark-virtual-assistant-services/": "Poshmark virtual assistant services",
  "/real-estate-virtual-assistant/": "real estate virtual assistants",
  "/hire-a-data-entry-virtual-assistant/": "data entry virtual assistants",
  "/cold-calling-virtual-assistant/": "cold calling virtual assistants",
  "/virtual-executive-assistant/": "virtual executive assistants",
  "/virtual-administrative-assistant/": "virtual administrative assistants",
};

/** Readable name of a service page path, for link text. */
export function serviceLabel(p: string): string {
  return SERVICE_LABELS[p] ?? p.replace(/^\/|\/$/g, "").replace(/-/g, " ");
}

export function topicBySlug(slug: string) {
  return TOPICS.find((t) => t.slug === slug);
}

const DIR = path.join(process.cwd(), "content", "blog");
let cache: BlogPost[] | null = null;

/** Every post, newest first. */
export function getAllPosts(): BlogPost[] {
  if (!cache) {
    cache = fs
      .readdirSync(DIR)
      .filter((f) => f.endsWith(".json"))
      .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as BlogPost)
      .sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : a.slug.localeCompare(b.slug)));
  }
  return cache;
}

export function getPostByPath(p: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.path === p);
}

export function getPostsByTopic(topic: string): BlogPost[] {
  return getAllPosts().filter((p) => p.topic === topic);
}

/** Up to `n` other posts from the same topic, the ones next to this post by date. */
export function getRelatedPosts(post: BlogPost, n = 3): BlogPost[] {
  const same = getPostsByTopic(post.topic);
  const i = same.findIndex((p) => p.slug === post.slug);
  const out: BlogPost[] = [];
  for (let k = 1; out.length < n && k < same.length; k++) out.push(same[(i + k) % same.length]);
  return out;
}

export function getTotalPages(): number {
  return Math.ceil(getAllPosts().length / POSTS_PER_PAGE);
}

export function getPage(page: number): BlogPost[] {
  return getAllPosts().slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
}

export function pagePath(page: number): string {
  return page <= 1 ? "/blog/" : `/blog/page/${page}/`;
}

/** Root-relative path of every post (the exact old WordPress URLs). */
export function getPostPaths(): string[] {
  return getAllPosts().map((p) => p.path);
}

/** Pagination pages /blog/page/N/ (N >= 2). Not for the sitemap (architecture: excluded). */
export function getBlogPaginationPaths(): string[] {
  return Array.from({ length: Math.max(0, getTotalPages() - 1) }, (_, i) => pagePath(i + 2));
}

/** Every indexable blog URL path: /blog/, the topic pages and every post. For the sitemap. */
export function getAllBlogPaths(): string[] {
  return ["/blog/", ...TOPICS.map((t) => `/blog/topic/${t.slug}/`), ...getPostPaths()];
}

/** Same list with each post's modified date, for sitemap lastModified. */
export function getBlogSitemapEntries(): { path: string; lastModified?: string }[] {
  const latest = getAllPosts()[0]?.modified;
  return [
    { path: "/blog/", lastModified: latest },
    ...TOPICS.map((t) => ({ path: `/blog/topic/${t.slug}/`, lastModified: getPostsByTopic(t.slug)[0]?.modified })),
    ...getAllPosts().map((p) => ({ path: p.path, lastModified: p.modified })),
  ];
}

const fmt = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
/** "20 October 2026"-style date from the stored ISO string (stored in UTC). */
export function formatDate(iso: string): string {
  return fmt.format(new Date(iso.slice(0, 10) + "T00:00:00Z"));
}

// Service pages carried over from the old site (one JSON file each in content/service-pages/).
import fs from "node:fs";
import path from "node:path";

export type ServicePageData = {
  path: string; // e.g. "/walmart-virtual-assistant-services/"
  title: string; // <title>, without the " | Keach" suffix
  description: string;
  h1: string;
  lede: string;
  group: "ecommerce" | "reseller" | "amazon" | "business" | "marketing" | "staff";
  role?: "ecommerce" | "bookkeeping" | "sales" | "marketing" | "admin";
  tasks: string[];
  sections: { h2: string; paras?: string[]; list?: string[] }[];
  faqs: { q: string; a: string }[];
  amazonLogin?: boolean;
};

const DIR = path.join(process.cwd(), "content", "service-pages");
let cache: ServicePageData[] | null = null;

export function getAllServicePages(): ServicePageData[] {
  if (!cache) {
    cache = fs.existsSync(DIR)
      ? fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")))
      : [];
  }
  return cache!;
}

export const getServicePage = (p: string) => getAllServicePages().find((s) => s.path === p);

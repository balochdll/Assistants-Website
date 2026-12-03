// One line per service, used by the hubs. Describes tasks only; no claims beyond owner-answers.md.

export type Service = { name: string; href: string; line: string };

export const marketplaceServices: Service[] = [
  { name: "Amazon VA", href: "/amazon-virtual-assistant-services/", line: "Buyer messages, listings, inventory and order processing, through a Seller Central user account you control." },
  { name: "Walmart VA", href: "/walmart-virtual-assistant-services/", line: "Listings, orders, inventory and customer messages for Walmart Marketplace sellers." },
  { name: "Shopify VA", href: "/hire-a-shopify-virtual-assistant/", line: "Products, orders, customer service and store upkeep in your Shopify admin." },
];

export const resellerServices: Service[] = [
  { name: "eBay VA", href: "/ebay-virtual-assistant-services/", line: "Listings, item specifics, messages and orders for eBay sellers." },
  { name: "Poshmark VA", href: "/poshmark-virtual-assistant-services/", line: "Listings, closet upkeep and buyer offers for Poshmark resellers." },
  { name: "Mercari VA", href: "/mercari-virtual-assistant-services/", line: "Listings, pricing updates and buyer messages for Mercari sellers." },
  { name: "Whatnot VA", href: "/whatnot-virtual-assistant-services/", line: "Listings, inventory, customer messages and order handling for Whatnot sellers." },
  { name: "Etsy VA", href: "/etsy-virtual-assistant-services/", line: "Listings, tags, messages and orders for Etsy shops." },
];

export const amazonServices: Service[] = [
  { name: "Amazon listing services", href: "/amazon-product-listing-services/", line: "Titles, bullets, descriptions and backend keywords written for your products." },
  { name: "Amazon SEO services", href: "/amazon-seo-services/", line: "Keyword research and listing optimization for Amazon search." },
  { name: "Amazon ads support", href: "/amazon-marketing-services/", line: "Day-to-day help running and reporting on your Amazon ad campaigns." },
];

export const businessServices: Service[] = [
  { name: "Bookkeeping VA", href: "/virtual-bookkeeping-assistant-services/", line: "Invoices, receipts, expenses and reconciliations, kept current every week." },
  { name: "Real estate VA", href: "/real-estate-virtual-assistant/", line: "Lead follow-up, CRM updates, listing admin and scheduling for agents." },
  { name: "Cold calling VA", href: "/cold-calling-virtual-assistant/", line: "Calls to your lead list, follow-ups, CRM notes and booked appointments." },
  { name: "Administrative VA", href: "/virtual-administrative-assistant/", line: "Inbox, calendar, documents and the daily admin that piles up." },
  { name: "Executive VA", href: "/virtual-executive-assistant/", line: "Inbox and calendar management, travel and meeting prep for busy owners." },
  { name: "Data entry VA", href: "/hire-a-data-entry-virtual-assistant/", line: "Spreadsheets, CRM records and databases kept accurate and up to date." },
];

export const marketingServices: Service[] = [
  { name: "Social media VA", href: "/social-media-virtual-assistant/", line: "Scheduling posts, replying to comments and reporting on your accounts." },
  { name: "SEO VA", href: "/seo-virtual-assistant/", line: "Keyword research, on-page fixes and content updates for your site." },
  { name: "Marketing VA", href: "/digital-marketing-virtual-assistant/", line: "Email, campaigns and reporting support for your marketing." },
  { name: "Content writing VA", href: "/content-writing-virtual-assistant/", line: "Blog posts, product copy and website updates in your voice." },
];

export const staffAug: Service = { name: "Staff augmentation", href: "/staff-augmentation-services/", line: "Remote developers, QA, DevOps, data and AI specialists, designers and recruiters added to your team." };

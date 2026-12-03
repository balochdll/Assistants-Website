// Homepage content. Facts must match owner-answers.md "Say on the site".

export type Slot = "messages" | "inbox" | "inventory" | "listings" | "calls" | "books";

// Example week: each block is one VA task (half-hour rows from 9am, row 2 = 9:00).
export const weekBlocks: { slot: Slot; col: number; row: number; span: number }[] = [
  { slot: "messages", col: 2, row: 2, span: 3 }, { slot: "inbox", col: 2, row: 6, span: 2 },
  { slot: "inventory", col: 2, row: 12, span: 2 }, { slot: "listings", col: 2, row: 14, span: 4 },
  { slot: "listings", col: 3, row: 2, span: 4 }, { slot: "calls", col: 3, row: 7, span: 3 },
  { slot: "messages", col: 3, row: 14, span: 2 },
  { slot: "messages", col: 4, row: 2, span: 3 }, { slot: "books", col: 4, row: 6, span: 3 },
  { slot: "listings", col: 4, row: 10, span: 4 }, { slot: "inbox", col: 4, row: 15, span: 2 },
  { slot: "calls", col: 5, row: 2, span: 2 }, { slot: "inventory", col: 5, row: 5, span: 3 },
  { slot: "messages", col: 5, row: 13, span: 3 },
  { slot: "messages", col: 6, row: 2, span: 2 }, { slot: "books", col: 6, row: 5, span: 3 },
  { slot: "listings", col: 6, row: 9, span: 4 }, { slot: "calls", col: 6, row: 14, span: 3 },
];

// The owner's own work stays grey.
export const ownBlocks = [
  { col: 2, row: 8, span: 3 }, { col: 3, row: 11, span: 2 }, { col: 5, row: 9, span: 3 },
];

export type RoleKey = "ecommerce" | "bookkeeping" | "sales" | "marketing" | "admin";

// Each VA specializes in one kind of work (owner, 3 Dec 2026).
export const roles: Record<RoleKey, { label: string; article: string; tasks: Record<Slot, string>; own: string[] }> = {
  ecommerce: { label: "Ecommerce", article: "an", tasks: { messages: "Messages", inbox: "Orders", inventory: "Inventory", listings: "Listings", calls: "Returns", books: "Crosslisting" }, own: ["Sourcing", "Supplier", "Photo shoot"] },
  bookkeeping: { label: "Bookkeeping", article: "a", tasks: { messages: "Invoices", inbox: "Receipts", inventory: "Payables", listings: "Reconciling", calls: "Expenses", books: "Reports" }, own: ["Clients", "Tax planning", "Sales"] },
  sales: { label: "Sales calls", article: "a", tasks: { messages: "Cold calls", inbox: "Lead lists", inventory: "CRM updates", listings: "Cold calls", calls: "Follow-ups", books: "Booking appts" }, own: ["Closing calls", "Proposals", "Site visits"] },
  marketing: { label: "Marketing", article: "a", tasks: { messages: "Social posts", inbox: "Comments", inventory: "Reporting", listings: "Content", calls: "Email", books: "SEO" }, own: ["Strategy", "Shoot", "Client call"] },
  admin: { label: "Admin", article: "an", tasks: { messages: "Inbox", inbox: "Scheduling", inventory: "Data entry", listings: "Documents", calls: "Calendar", books: "Travel" }, own: ["Meetings", "Planning", "Client call"] },
};

export const promises = [
  { icon: "tag", text: "From $6.99/hr, no setup fee" },
  { icon: "clock", text: "3-day free trial, role and availability permitting" },
  { icon: "swap", text: "Free VA replacement, any time" },
  { icon: "refund", text: "Trial deposit refunded if it's not a fit" },
] as const;

export const permissions = [
  { area: "Buyer messages", ok: true, text: "Can manage" },
  { area: "Listings and inventory", ok: true, text: "Can manage" },
  { area: "Orders and returns", ok: true, text: "Can view" },
  { area: "Payments and bank details", ok: false, text: "No access" },
  { area: "Account settings", ok: false, text: "No access" },
];

export const resellerFlow = [
  { who: "You", text: "Shoot the item and add a note", va: false },
  { who: "Your VA", text: "Writes the title and description", va: true },
  { who: "Your VA", text: "Fills item specifics and prices", va: true },
  { who: "Your VA", text: "Lists, crosslists and delists", va: true },
];
export const marketplaces = ["eBay", "Poshmark", "Mercari", "Whatnot", "Etsy"];

export const steps = [
  { when: "Today", title: "Book a 15-minute call", text: "Tell us the tasks, the tools and the hours you need covered." },
  { when: "Usually within a week", title: "We match you with a trained VA", text: "Every VA is background-checked, college-educated and has passed our English and skills tests, and we train them before placement." },
  { when: "First 3 days", title: "Try them free", text: "A small refundable deposit verifies your payment method. If it works out, it's credited to your first bill. Trials depend on the role and VA availability." },
  { when: "Every week after", title: "Keep going month-to-month", text: "Your account manager checks in and you get a weekly report of what your VA did." },
];

export const gets = [
  { title: "A dedicated VA", text: "One person, trained for your kind of work, working your US business hours." },
  { title: "Fast replies", text: "Your VA replies to you within 15 minutes during working hours." },
  { title: "A named account manager", text: "One contact at Keach for anything that isn't working." },
  { title: "A weekly report", text: "What got done, in writing, every week." },
  { title: "Free replacement", text: "Not the right fit? We replace your VA, free, as often as you need." },
  { title: "Your trial deposit back if it's not a fit", text: "If the trial doesn't work out and you'd rather not try another VA, we refund the deposit." },
];

export const report = [
  { task: "Answered buyer messages", day: "Mon to Fri" },
  { task: "New listings written", day: "Tue, Thu" },
  { task: "Inventory sheet updated", day: "Mon, Wed" },
  { task: "Returns processed", day: "Wed" },
  { task: "Orders checked for delays", day: "Fri" },
];

export const priceRows = [
  { k: "Full-time", v: "40 hours a week" },
  { k: "Part-time", v: "20+ hours a week, at a higher hourly rate we quote on your call" },
  { k: "Billing", v: "Monthly in advance, or weekly if you prefer" },
  { k: "Terms", v: "Month-to-month, with one month's notice to cancel" },
];

export const faqs: { q: string; a: string; link?: { label: string; href: string } }[] = [
  { q: "How much does a virtual assistant cost?", a: "VAs start from $6.99/hr. Your rate depends on the role and hours, and we quote it on your call before you pay anything. Full-time is 40 hours a week; part-time is 20+ hours at a higher rate.", link: { label: "Read our VA cost guide", href: "/virtual-assistant-cost/" } },
  { q: "Is there a contract?", a: "No. Billing is month-to-month, with one month's notice to cancel." },
  { q: "What if my VA isn't a good fit?", a: "Tell your account manager and we'll replace them, free, as often as you need. If the trial doesn't work out and you don't want to try someone else, we refund your trial deposit." },
  { q: "Can one VA do everything?", a: "No. Each VA is trained for one kind of work: ecommerce, bookkeeping, sales calls or marketing. All of them can pick up light admin. If you need two kinds of work, you work with a VA for each." },
  { q: "Do I need to give my VA my Amazon login?", a: "No. Your VA can work through a user account you create and control. Sharing your own login is up to you." },
  { q: "Where are your VAs based?", a: "In South Asia. They work your US business hours, and Keach is managed from Houston, Texas." },
  { q: "Is there a free trial?", a: "Yes, 3 days. A small deposit ($100–200) verifies your payment method. If the trial works out, it's credited to your first bill; if it doesn't, we refund it. Trials depend on the role and VA availability." },
  { q: "Do you hire VAs through this website?", a: "No. This site is for businesses looking for an assistant. We don't take VA applications through this website." },
];

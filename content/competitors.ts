// Competitor facts for "alternative" pages. Every row comes from the competitor's own public pages,
// read 3 Dec 2026 (research_notes/competitor-alternatives-2026-12-03.md). Re-check every 6 months.

export type Row = { k: string; them: string; us: string };
export type Competitor = {
  slug: string;
  name: string;
  site: string;
  checked: string;
  summary: string;
  rows: Row[];
  suitsThem: string[];
  differs: string[];
  sources: { label: string; href: string }[];
};

// Keach's side of every table, from owner-answers.md.
const us = {
  location: "South Asia, working your US business hours; managed from Houston",
  price: "From $6.99/hr; your rate depends on the role and hours, quoted before you pay",
  fees: "No onboarding fee, no platform fee",
  contract: "Month-to-month, billed monthly in advance (weekly on request)",
  notice: "One month's notice",
  trial: "3-day free trial, subject to role and availability; small refundable deposit",
  replacement: "Free replacement, any time, as often as you need",
  start: "Usually within a week of your call",
};

export const competitors: Competitor[] = [
  {
    slug: "wing-assistant-alternative",
    name: "Wing Assistant",
    site: "wingassistant.com",
    checked: "3 December 2026",
    summary: "Wing Assistant sells managed virtual assistants on fixed monthly plans. Keach bills by the hour from $6.99/hr and offers a short free trial. Here's how the published terms compare.",
    rows: [
      { k: "Where VAs are based", them: "Not stated on the pricing page; its FAQ says assistants are based all over the world", us: us.location },
      { k: "Published price", them: "$999/month for 160 hours (full-time); $699/month for 80 hours (part-time)", us: us.price },
      { k: "Fees", them: "Billing policy describes a non-refundable deposit (amount not published) and a $35/month fee when paying by card or ACH from month two", us: us.fees },
      { k: "Contract", them: "No long-term contract; monthly subscription that auto-renews", us: us.contract },
      { k: "Notice to cancel", them: "10 calendar days before the renewal date", us: us.notice },
      { k: "Free trial", them: "None found; free consultation call", us: us.trial },
      { k: "Replacement", them: "Free replacement included in both plans", us: us.replacement },
      { k: "Time to start", them: "\"Live in 48 hours\"", us: us.start },
    ],
    suitsThem: [
      "You want a fixed monthly price and can use close to 160 or 80 hours.",
      "You need a quick start; Wing advertises 48 hours.",
      "You want a shorter cancellation notice (10 days).",
    ],
    differs: [
      "You can try your VA free for 3 days before committing.",
      "No onboarding fee and no platform or card fee.",
      "Each VA specializes in one kind of work, with reseller platforms like Whatnot, Mercari and Poshmark covered.",
      "On Amazon, your VA never needs your login.",
    ],
    sources: [
      { label: "Wing Assistant pricing", href: "https://wingassistant.com/pricing" },
      { label: "Wing Assistant billing policy", href: "https://wingassistant.com/billing/" },
      { label: "Wing Assistant FAQ", href: "https://wingassistant.com/faq/" },
    ],
  },
  {
    slug: "virtustant-alternative",
    name: "Virtustant",
    site: "virtustant.com",
    checked: "3 December 2026",
    summary: "Virtustant is a remote staffing agency that places Latin American hires with US businesses at an all-in hourly rate. Here's how its published terms compare with Keach.",
    rows: [
      { k: "Where VAs are based", them: "Mainly Latin America (18 countries), plus South Africa and the Philippines", us: us.location },
      { k: "Published price", them: "Virtual assistants from $7/hr all-in; its own published median for VAs placed in H1 2026 is $10.10/hr", us: us.price },
      { k: "Fees", them: "$0 placement fee, no setup fees", us: us.fees },
      { k: "Contract", them: "Month-to-month; minimum 10 hours a week", us: "Month-to-month; full-time 40 hours or part-time 20+ hours a week" },
      { k: "Notice to cancel", them: "Not published (follows your agreement)", us: us.notice },
      { k: "Free trial", them: "None; free discovery call, pay only if you hire", us: us.trial },
      { k: "Replacement", them: "Lifetime replacement guarantee", us: us.replacement },
      { k: "Time to start", them: "Shortlist within 48 hours; start within 72 hours", us: us.start },
    ],
    suitsThem: [
      "You want a VA in Latin American time zones.",
      "You need fewer than 20 hours a week (its minimum is 10).",
      "You want to interview a shortlist of candidates yourself.",
    ],
    differs: [
      "Starting rate from $6.99/hr, with your exact rate quoted before you pay.",
      "You can try your VA free for 3 days.",
      "A named account manager and a weekly report of your VA's work.",
      "On Amazon, your VA never needs your login.",
    ],
    sources: [
      { label: "Virtustant pricing", href: "https://www.virtustant.com/pricing" },
      { label: "Virtustant homepage and FAQ", href: "https://www.virtustant.com/" },
    ],
  },
  {
    slug: "repstack-alternative",
    name: "RepStack",
    site: "repstack.co",
    checked: "3 December 2026",
    summary: "RepStack (repstack.co) is a remote staffing and employer-of-record agency focused on digital marketing and GoHighLevel agencies. Keach places specialist VAs with online sellers and small businesses. Here's how the published terms compare.",
    rows: [
      { k: "Who it's for", them: "Digital marketing agencies, GoHighLevel agencies, coaching and AI businesses", us: "Online sellers (Amazon, Walmart, Shopify, resellers) and small businesses" },
      { k: "Where staff are based", them: "Not stated", us: us.location },
      { k: "Published price", them: "Managed plan from $16/hr, all-inclusive; Self-Managed plan adds a placement fee and monthly fees", us: us.price },
      { k: "Contract", them: "Monthly contract with a 30-day minimum commitment", us: us.contract },
      { k: "Notice to cancel", them: "Not published", us: us.notice },
      { k: "Free trial", them: "None; 14-day hire guarantee", us: us.trial },
      { k: "Replacement", them: "Managed: unlimited replacements; Self-Managed: one free replacement in the first six months", us: us.replacement },
      { k: "Time to start", them: "Shortlist in 48 hours; its site also describes hiring in week two", us: us.start },
    ],
    suitsThem: [
      "You run a marketing or GoHighLevel agency and want staff trained for that work.",
      "You want an employer-of-record arrangement with payroll and benefits handled.",
    ],
    differs: [
      "Ecommerce, reseller, bookkeeping and sales specialists for owner-run businesses.",
      "Starting rate from $6.99/hr, quoted before you pay.",
      "A 3-day free trial, subject to role and availability.",
    ],
    sources: [
      { label: "RepStack homepage, plans and FAQ", href: "https://repstack.co/" },
      { label: "RepStack contact page", href: "https://repstack.co/contact-us/" },
    ],
  },
];

export const getCompetitor = (slug: string) => competitors.find((c) => c.slug === slug);

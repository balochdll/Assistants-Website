// Business facts and navigation. Only owner-confirmed facts (owner-answers.md) belong here.

export const SITE_URL = "https://keachassistants.com";

// Calendly event for the 15-minute call. Empty until the owner supplies it (GoHighLevel will replace it later).
export const CALENDLY_URL = "";

export const business = {
  name: "Keach Assistants",
  parent: "Keach Group",
  street: "5906 Jessamine St, Suite B4",
  city: "Houston",
  region: "TX",
  zip: "77081",
  phone: "+1 (866) 478-6664",
  phoneHref: "tel:+18664786664",
  email: "info@keachassistants.com",
  founded: "2023",
  founder: "Aman Ullah Baloch",
  hours: "Mon to Fri, 9am to 6pm Central",
  reviews: [
    { name: "Google", href: "https://www.google.com/maps/search/?api=1&query=Keach+Assistants+5906+Jessamine+St+Houston" },
    { name: "Clutch", href: "https://clutch.co/profile/keach-assistants" },
    { name: "Trustpilot", href: "https://www.trustpilot.com/review/keachassistants.com" },
  ],
};

export const fullAddress = `${business.street}, ${business.city}, ${business.region} ${business.zip}`;

type Link = { label: string; href: string };
type Group = { title: string; links: Link[] };
export type Menu = { label: string; groups?: Group[]; links?: Link[]; footerLinks?: Link[] };

export const menus: Menu[] = [
  {
    label: "Ecommerce VAs",
    groups: [
      { title: "Marketplace sellers", links: [
        { label: "Amazon VA", href: "/amazon-virtual-assistant-services/" },
        { label: "Walmart VA", href: "/walmart-virtual-assistant-services/" },
        { label: "Shopify VA", href: "/hire-a-shopify-virtual-assistant/" },
      ] },
      { title: "Resellers", links: [
        { label: "eBay VA", href: "/ebay-virtual-assistant-services/" },
        { label: "Poshmark VA", href: "/poshmark-virtual-assistant-services/" },
        { label: "Mercari VA", href: "/mercari-virtual-assistant-services/" },
        { label: "Whatnot VA", href: "/whatnot-virtual-assistant-services/" },
        { label: "Etsy VA", href: "/etsy-virtual-assistant-services/" },
        { label: "All reseller VAs", href: "/reseller-virtual-assistant-services/" },
      ] },
      { title: "Amazon services", links: [
        { label: "Amazon listing services", href: "/amazon-product-listing-services/" },
        { label: "Amazon SEO services", href: "/amazon-seo-services/" },
        { label: "Amazon ads support", href: "/amazon-marketing-services/" },
      ] },
    ],
    footerLinks: [{ label: "View all ecommerce VAs", href: "/ecommerce-virtual-assistant-services/" }],
  },
  {
    label: "Business VAs",
    groups: [
      { title: "Most requested", links: [
        { label: "Bookkeeping VA", href: "/virtual-bookkeeping-assistant-services/" },
        { label: "Real estate VA", href: "/real-estate-virtual-assistant/" },
        { label: "Cold calling VA", href: "/cold-calling-virtual-assistant/" },
      ] },
      { title: "Admin support", links: [
        { label: "Administrative VA", href: "/virtual-administrative-assistant/" },
        { label: "Executive VA", href: "/virtual-executive-assistant/" },
        { label: "Data entry VA", href: "/hire-a-data-entry-virtual-assistant/" },
      ] },
      { title: "Marketing", links: [
        { label: "Social media VA", href: "/social-media-virtual-assistant/" },
        { label: "SEO VA", href: "/seo-virtual-assistant/" },
        { label: "Marketing VA", href: "/digital-marketing-virtual-assistant/" },
        { label: "Content writing VA", href: "/content-writing-virtual-assistant/" },
      ] },
    ],
    footerLinks: [
      { label: "View all business VAs", href: "/virtual-assistant-for-small-business/" },
      { label: "Need developers or technical staff? Staff augmentation", href: "/staff-augmentation-services/" },
      { label: "All services", href: "/services/" },
    ],
  },
  { label: "Pricing", links: [{ label: "Pricing", href: "/pricing/" }] },
  { label: "How it works", links: [{ label: "How it works", href: "/how-it-works/" }] },
  { label: "Resources", groups: [{ title: "", links: [
    { label: "VA cost guide", href: "/virtual-assistant-cost/" },
    { label: "Compare your options", href: "/compare/" },
    { label: "FAQ", href: "/faq/" },
    { label: "Free trial", href: "/free-trial/" },
    { label: "Blog", href: "/blog/" },
  ] }] },
  { label: "About", groups: [{ title: "", links: [
    { label: "About Keach", href: "/about-us/" },
    { label: "Houston office", href: "/virtual-assistant-houston/" },
    { label: "Contact", href: "/contact-us/" },
  ] }] },
];

export const footerCols: Group[] = [
  { title: "Ecommerce VAs", links: [
    { label: "Amazon", href: "/amazon-virtual-assistant-services/" },
    { label: "Walmart", href: "/walmart-virtual-assistant-services/" },
    { label: "Shopify", href: "/hire-a-shopify-virtual-assistant/" },
    { label: "eBay", href: "/ebay-virtual-assistant-services/" },
    { label: "Poshmark", href: "/poshmark-virtual-assistant-services/" },
    { label: "Mercari", href: "/mercari-virtual-assistant-services/" },
    { label: "Whatnot", href: "/whatnot-virtual-assistant-services/" },
    { label: "Etsy", href: "/etsy-virtual-assistant-services/" },
    { label: "All reseller VAs", href: "/reseller-virtual-assistant-services/" },
    { label: "All ecommerce VAs", href: "/ecommerce-virtual-assistant-services/" },
  ] },
  { title: "Business VAs", links: [
    { label: "Bookkeeping", href: "/virtual-bookkeeping-assistant-services/" },
    { label: "Real estate", href: "/real-estate-virtual-assistant/" },
    { label: "Cold calling", href: "/cold-calling-virtual-assistant/" },
    { label: "Administrative", href: "/virtual-administrative-assistant/" },
    { label: "Executive", href: "/virtual-executive-assistant/" },
    { label: "Data entry", href: "/hire-a-data-entry-virtual-assistant/" },
    { label: "Social media", href: "/social-media-virtual-assistant/" },
    { label: "SEO", href: "/seo-virtual-assistant/" },
    { label: "Marketing", href: "/digital-marketing-virtual-assistant/" },
    { label: "Content writing", href: "/content-writing-virtual-assistant/" },
    { label: "Staff augmentation", href: "/staff-augmentation-services/" },
    { label: "All business VAs", href: "/virtual-assistant-for-small-business/" },
  ] },
  { title: "Company", links: [
    { label: "About Keach", href: "/about-us/" },
    { label: "How it works", href: "/how-it-works/" },
    { label: "Houston office", href: "/virtual-assistant-houston/" },
    { label: "Contact", href: "/contact-us/" },
    { label: "Book a call", href: "/book-a-call/" },
  ] },
  { title: "Resources", links: [
    { label: "Pricing", href: "/pricing/" },
    { label: "VA cost guide", href: "/virtual-assistant-cost/" },
    { label: "Compare your options", href: "/compare/" },
    { label: "FAQ", href: "/faq/" },
    { label: "Free trial", href: "/free-trial/" },
    { label: "Blog", href: "/blog/" },
    { label: "All services", href: "/services/" },
  ] },
];

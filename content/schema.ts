import { SITE_URL, business } from "./site";

// The one business entity. No AggregateRating or Review: ratings only come from live profiles.
export const orgLd = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#org`,
  name: business.name,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/keach-logo.png`,
  telephone: "+1-866-478-6664",
  email: business.email,
  foundingDate: business.founded,
  founder: { "@type": "Person", name: business.founder },
  parentOrganization: { "@type": "Organization", name: business.parent },
  address: { "@type": "PostalAddress", streetAddress: business.street, addressLocality: business.city, addressRegion: business.region, postalCode: business.zip, addressCountry: "US" },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
  areaServed: "US",
  sameAs: business.reviews.filter((r) => r.name !== "Google").map((r) => r.href),
};

export const ldScript = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

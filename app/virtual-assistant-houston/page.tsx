import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";
import ServiceList from "@/components/ServiceList";
import { business, fullAddress } from "@/content/site";
import { ldScript, orgLd } from "@/content/schema";
import { businessServices, marketplaceServices } from "@/content/services";

export const metadata: Metadata = {
  title: "Virtual Assistant Company in Houston, TX",
  description: `Keach Assistants is a Houston virtual assistant company at ${fullAddress}. Dedicated, trained VAs for sellers and small businesses, from $6.99/hr.`,
  alternates: { canonical: "/virtual-assistant-houston/" },
};

export default function Houston() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Keach Assistants ${fullAddress}`)}`;
  const rows = [
    { k: "Office", v: <>{fullAddress}. <a href={map}>Open in Google Maps</a></> },
    { k: "Office hours", v: business.hours },
    { k: "Phone", v: <a href={business.phoneHref}>{business.phone}</a> },
    { k: "Email", v: <a href={`mailto:${business.email}`}>{business.email}</a> },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript({ "@context": "https://schema.org", ...orgLd })} />
      <div className="wrap"><Breadcrumbs items={[{ name: "About", href: "/about-us/" }, { name: "Houston office", href: "/virtual-assistant-houston/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>A Houston virtual assistant company</h1>
          <p className="lede">Keach Assistants is run from our office on Jessamine St in Houston. We place dedicated, trained VAs with sellers and small businesses across the US, managed from here.</p>
          <p style={{ marginTop: 24 }}><Link className="btn btn-primary" href="/book-a-call/">Book a 15-min call</Link></p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="visit-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="visit-h">Find us</h2>
            <p style={{ marginTop: 22 }}>Our VAs are based in South Asia and work your US business hours. Keach is managed from Houston, and every client gets a named account manager.</p>
            <p>Founded by {business.founder}. Our team started working together as freelancers around 2020 and launched Keach Assistants in Houston in 2023.</p>
          </div>
          <ul className="facts">{rows.map((r) => <li key={r.k}><strong>{r.k}</strong><span>{r.v}</span></li>)}</ul>
        </div>
      </section>
      <section className="sec" aria-labelledby="hand-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="hand-h">Roles we place</h2>
            <p>Each VA is trained for one kind of work.</p>
          </div>
          <ServiceList title="Small businesses" items={businessServices.slice(0, 4)} />
          <ServiceList title="Online sellers" items={marketplaceServices} />
        </div>
      </section>
      <section className="sec" aria-labelledby="rev-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="rev-h">Read reviews</h2></div>
          <div className="reviews" style={{ marginTop: 0 }}>{business.reviews.map((r) => <a key={r.name} href={r.href}>{r.name}</a>)}</div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

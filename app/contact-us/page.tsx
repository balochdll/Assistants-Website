import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { business, fullAddress } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Keach Assistants, Houston",
  description: `Contact Keach Assistants: ${fullAddress}. Call ${business.phone} or email ${business.email}. Office hours ${business.hours}.`,
  alternates: { canonical: "/contact-us/" },
};

// shortcut: no message form until GoHighLevel is connected; phone, email and booking cover contact for now.
export default function Contact() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Keach Assistants ${fullAddress}`)}`;
  const rows = [
    { k: "Phone", v: <a href={business.phoneHref}>{business.phone}</a> },
    { k: "Email", v: <a href={`mailto:${business.email}`}>{business.email}</a> },
    { k: "Office", v: <>{fullAddress}. <a href={map}>Open in Google Maps</a></> },
    { k: "Office hours", v: business.hours },
  ];
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Contact", href: "/contact-us/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>Contact Keach Assistants</h1>
          <p className="lede">Call, email or book a 15-minute call. Our Houston team answers {business.hours}.</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap split" style={{ alignItems: "start" }}>
          <ul className="facts">{rows.map((r) => <li key={r.k}><strong>{r.k}</strong><span>{r.v}</span></li>)}</ul>
          <div className="summary">
            <h2 style={{ fontSize: 24 }}>Looking for a VA?</h2>
            <p className="caveat">The fastest way is a 15-minute call. We scope the work and quote your exact rate.</p>
            <p style={{ marginTop: 18 }}><Link className="btn btn-primary" href="/book-a-call/">Book a 15-min call</Link></p>
            <p className="caveat" style={{ marginTop: 18 }}>Looking for VA work? We don&apos;t take VA applications through this website.</p>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";
import { SITE_URL, business, fullAddress } from "@/content/site";
import { ldScript } from "@/content/schema";

export const metadata: Metadata = {
  title: "About Keach Assistants",
  description: "Keach Assistants is a Houston virtual assistant company, part of Keach Group, founded by Aman Ullah Baloch and launched in 2023.",
  alternates: { canonical: "/about-us/" },
};

const facts = [
  { k: "Founded", v: "Launched in Houston in 2023. The team worked together as freelancers from around 2020." },
  { k: "Founder", v: `${business.founder}, Founder and CEO` },
  { k: "Office", v: fullAddress },
  { k: "Our VAs", v: "Based in South Asia, working your US business hours" },
  { k: "Part of", v: business.parent },
];

const ld = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/about-us/`,
  about: { "@id": `${SITE_URL}/#org` },
  mainEntity: { "@type": "Person", name: business.founder, jobTitle: "Founder and CEO", worksFor: { "@id": `${SITE_URL}/#org` } },
};

export default function About() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(ld)} />
      <div className="wrap"><Breadcrumbs items={[{ name: "About", href: "/about-us/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>About Keach Assistants</h1>
          <p className="lede">We place dedicated, trained virtual assistants with online sellers and small businesses in the US, and manage them from our office in Houston.</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="founder-h">
        <div className="wrap founder">
          {/* shortcut: placeholder until the owner supplies the founder photo */}
          <div className="photo-ph" role="img" aria-label="Placeholder: founder photo">PLACEHOLDER<br />Founder photo:<br />{business.founder}</div>
          <div>
            <h2 id="founder-h" style={{ fontSize: 32 }}>{business.founder}</h2>
            <p className="role">Founder and CEO</p>
            <div className="ph-stack"><span className="ph">NEED: Aman&apos;s story in his own words (why he started Keach, what he checks personally)</span></div>
          </div>
        </div>
      </section>
      <section className="sec" aria-labelledby="facts-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="facts-h">The short version</h2>
            <p style={{ marginTop: 22 }}>Each VA is trained for one kind of work, and every client gets a named account manager and a weekly report. <Link href="/how-it-works/">How it works</Link></p>
          </div>
          <ul className="facts">{facts.map((f) => <li key={f.k}><strong>{f.k}</strong><span>{f.v}</span></li>)}</ul>
        </div>
      </section>
      <section className="sec" aria-labelledby="rev-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="rev-h">What clients say</h2><p>Read our reviews on the platforms where clients leave them.</p></div>
          <div className="reviews" style={{ marginTop: 0 }}>{business.reviews.map((r) => <a key={r.name} href={r.href}>{r.name}</a>)}</div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

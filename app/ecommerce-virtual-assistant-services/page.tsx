import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";
import ServiceList from "@/components/ServiceList";
import { amazonServices, marketplaceServices, resellerServices } from "@/content/services";

export const metadata: Metadata = {
  title: "Ecommerce Virtual Assistant Services for Online Sellers",
  description: "Hire an ecommerce virtual assistant for Amazon, Walmart, Shopify, eBay, Poshmark, Mercari, Whatnot or Etsy. Trained, dedicated, from $6.99/hr, month-to-month.",
  alternates: { canonical: "/ecommerce-virtual-assistant-services/" },
};

const tasks = ["Buyer messages", "Listings", "Inventory checks", "Orders and returns", "Crosslisting", "Customer queries", "Reviews and feedback", "Reports"];

export default function Ecommerce() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Services", href: "/services/" }, { name: "Ecommerce VAs", href: "/ecommerce-virtual-assistant-services/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>Ecommerce virtual assistant services</h1>
          <p className="lede">A dedicated ecommerce VA who knows your marketplace and keeps your store moving: buyer messages, listings, inventory and orders, done during your US business hours. From $6.99/hr, month-to-month.</p>
          <p style={{ marginTop: 24 }}><Link className="btn btn-primary" href="/book-a-call/?role=ecommerce">Book a 15-min call</Link></p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="tasks-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="tasks-h">What an ecommerce VA takes off your plate</h2>
            <p style={{ marginTop: 22 }}>Ecommerce VAs specialize in store work. They can also pick up light admin, but bookkeeping, sales calls and marketing are separate specialists.</p>
          </div>
          <ul className="tasks">{tasks.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>
      <section className="sec" aria-labelledby="mk-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="mk-h">Pick your marketplace</h2></div>
          <ServiceList title="Marketplace sellers" items={marketplaceServices} />
          <ServiceList title="Resellers" items={resellerServices} />
          <ServiceList title="Amazon services" items={amazonServices} />
          <p className="aside-link">Selling on several platforms? <Link href="/reseller-virtual-assistant-services/">See how crosslisting works</Link></p>
        </div>
      </section>
      <section className="sec" aria-labelledby="safe-h">
        <div className="wrap prose">
          <h2 id="safe-h">Your VA never needs your Amazon login</h2>
          <p style={{ marginTop: 22, maxWidth: "46em" }}>On Amazon, your VA works through a user account you set up and control in Seller Central. On Walmart or Shopify, ask us how access works on your store. <Link href="/how-it-works/">How hiring works</Link></p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

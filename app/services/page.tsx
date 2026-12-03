import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";
import ServiceList from "@/components/ServiceList";
import { amazonServices, businessServices, marketingServices, marketplaceServices, resellerServices, staffAug } from "@/content/services";

export const metadata: Metadata = {
  title: "Virtual Assistant Services for Sellers and Small Businesses",
  description: "Every Keach virtual assistant service: ecommerce VAs for Amazon, Walmart, Shopify and resellers, plus bookkeeping, sales, admin and marketing VAs. From $6.99/hr.",
  alternates: { canonical: "/services/" },
};

export default function Services() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Services", href: "/services/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>Virtual assistant services</h1>
          <p className="lede">Every Keach VA is trained for one kind of work. Find the specialist you need below. All of them work your US business hours, from $6.99/hr, month-to-month.</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="ecom-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="ecom-h">For online sellers</h2></div>
          <ServiceList title="Marketplace sellers" items={marketplaceServices} />
          <ServiceList title="Resellers" items={resellerServices} />
          <ServiceList title="Amazon services" items={amazonServices} />
        </div>
      </section>
      <section className="sec" aria-labelledby="biz-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="biz-h">For small businesses</h2></div>
          <ServiceList title="Most requested" items={businessServices.slice(0, 3)} />
          <ServiceList title="Admin support" items={businessServices.slice(3)} />
          <ServiceList title="Marketing" items={marketingServices} />
          <ServiceList title="Technical staff" items={[staffAug]} />
        </div>
      </section>
      <FinalCta title="Not sure which VA you need?" text="Tell us the work on a 15-minute call and we'll match the right specialist and quote your exact rate." />
    </>
  );
}

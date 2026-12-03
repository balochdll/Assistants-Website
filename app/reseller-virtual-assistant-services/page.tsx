import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";
import ServiceList from "@/components/ServiceList";
import { resellerServices } from "@/content/services";
import { resellerFlow } from "@/content/home";

export const metadata: Metadata = {
  title: "Reseller Virtual Assistant: Listing and Crosslisting Help",
  description: "A reseller VA for eBay, Poshmark, Mercari, Whatnot and Etsy. You take the photos; your VA writes, lists, crosslists and delists. From $6.99/hr.",
  alternates: { canonical: "/reseller-virtual-assistant-services/" },
};

export default function Resellers() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Services", href: "/services/" }, { name: "Ecommerce VAs", href: "/ecommerce-virtual-assistant-services/" }, { name: "Reseller VAs", href: "/reseller-virtual-assistant-services/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>You take the photos. Your VA does the listing.</h1>
          <p className="lede">A reseller virtual assistant writes your titles and descriptions, fills item specifics, and lists or crosslists on eBay, Poshmark, Mercari, Whatnot and Etsy. From $6.99/hr, month-to-month.</p>
          <p style={{ marginTop: 24 }}><Link className="btn btn-primary" href="/book-a-call/?role=ecommerce">Book a 15-min call</Link></p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="flow-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="flow-h">How listing works with a VA</h2>
            <p>Send the photos and your notes. They can run the crosslisting tools you already pay for, delist sold items and keep your inventory sheet current.</p>
          </div>
          <ol className="flow">
            {resellerFlow.map((f) => <li className={f.va ? "va" : "you"} key={f.text}><span className="who">{f.who}</span><strong>{f.text}</strong></li>)}
          </ol>
        </div>
      </section>
      <section className="sec" aria-labelledby="plat-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="plat-h">Pick your platform</h2></div>
          <ServiceList items={resellerServices} />
        </div>
      </section>
      <FinalCta title="Clear the listing backlog" text="Tell us your platforms and weekly volume on a 15-minute call and we'll quote your exact rate." />
    </>
  );
}

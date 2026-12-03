import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";
import ServiceList from "@/components/ServiceList";
import { businessServices, marketingServices, staffAug } from "@/content/services";

export const metadata: Metadata = {
  title: "Virtual Assistant for Small Business: Bookkeeping, Sales, Admin",
  description: "Hire a virtual assistant for your small business: bookkeeping, cold calling, real estate, admin, executive and marketing VAs. From $6.99/hr, month-to-month.",
  alternates: { canonical: "/virtual-assistant-for-small-business/" },
};

export default function SmallBusiness() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Services", href: "/services/" }, { name: "Business VAs", href: "/virtual-assistant-for-small-business/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>Virtual assistants for small businesses</h1>
          <p className="lede">Pick the specialist you need: a bookkeeping VA for the books, a sales VA for the call list, an admin VA for the inbox and calendar. Each works your US business hours, from $6.99/hr, month-to-month.</p>
          <p style={{ marginTop: 24 }}><Link className="btn btn-primary" href="/book-a-call/">Book a 15-min call</Link></p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="roles-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="roles-h">Choose a role</h2>
            <p>Each VA is trained for one kind of work, and all of them can pick up light admin. If you need two kinds of work, you work with a VA for each.</p>
          </div>
          <ServiceList title="Most requested" items={businessServices.slice(0, 3)} />
          <ServiceList title="Admin support" items={businessServices.slice(3)} />
          <ServiceList title="Marketing" items={marketingServices} />
          <ServiceList title="Need technical staff?" items={[staffAug]} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}

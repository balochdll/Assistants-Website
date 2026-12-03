import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";
import Icon from "@/components/Icon";
import PlanStrip from "@/components/PlanStrip";
import ServiceList from "@/components/ServiceList";
import { amazonServices } from "@/content/services";
import { permissions, priceRows } from "@/content/home";

export const metadata: Metadata = {
  title: "Amazon Virtual Assistant Services for Sellers | From $6.99/hr",
  description: "Hire a dedicated Amazon virtual assistant for buyer messages, listings and inventory. Works through a Seller Central user account you control. From $6.99/hr, month-to-month.",
  alternates: { canonical: "/amazon-virtual-assistant-services/" },
};

const starter = [
  { k: "Buyer messages", v: "Answered during your US business hours, with replies to you within 15 minutes when something needs your call." },
  { k: "Listings", v: "New listings written and existing ones kept up to date: titles, bullets, images and backend keywords." },
  { k: "Inventory", v: "Stock levels checked, low-stock flagged and your inventory sheet kept current." },
  { k: "Orders and returns", v: "Order issues followed up and returns processed." },
  { k: "Reports", v: "What got done, in your weekly report." },
];

const faqs = [
  { q: "How much does an Amazon VA cost?", a: "Amazon VAs start from $6.99/hr. Your rate depends on the work and the hours, and we quote it on a 15-minute call before you pay anything. Full-time is 40 hours a week; part-time is 20+ hours at a higher rate." },
  { q: "Do I need to give my VA my Seller Central login?", a: "No. You add your VA as a user in Seller Central and choose what they can see and change. You can remove their access whenever you want. Sharing your own login is up to you." },
  { q: "Can my Amazon VA also do my bookkeeping or ads strategy?", a: "Each VA is trained for one kind of work. Your Amazon VA handles store work and light admin. For bookkeeping or marketing, you work with a specialist VA for that." },
  { q: "How fast can a VA start?", a: "A VA usually starts within a week of your call. You can try them free for 3 days first; a small refundable deposit verifies your payment method." },
  { q: "What if the VA isn't right for my store?", a: "Tell your account manager and we'll replace them, free, as often as you need." },
];

export default function Amazon() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Amazon virtual assistant services",
    serviceType: "Amazon virtual assistant",
    provider: { "@id": "https://keachassistants.com/#org" },
    areaServed: "US",
    url: "https://keachassistants.com/amazon-virtual-assistant-services/",
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="wrap"><Breadcrumbs items={[{ name: "Services", href: "/services/" }, { name: "Ecommerce VAs", href: "/ecommerce-virtual-assistant-services/" }, { name: "Amazon VA", href: "/amazon-virtual-assistant-services/" }]} /></div>

      <section className="page-hero">
        <div className="wrap">
          <h1>Amazon virtual assistant services for sellers</h1>
          <p className="lede">A dedicated Amazon VA who answers buyer messages, keeps your listings current and checks your inventory, during your US business hours. Managed from Houston, from $6.99/hr, month-to-month.</p>
          <p style={{ marginTop: 24, display: "flex", gap: "14px 22px", flexWrap: "wrap", alignItems: "center" }}>
            <Link className="btn btn-primary" href="/book-a-call/?role=ecommerce">Book a 15-min call</Link>
            <Link href="/pricing/">See pricing</Link>
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="start-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="start-h">Where most Amazon sellers start</h2>
            <p style={{ marginTop: 22 }}>Sellers usually hand off buyer messages first, then listing updates and inventory checks. Your VA takes these on in your hours, and you see it all in a weekly report.</p>
          </div>
          <ul className="facts">{starter.map((s) => <li key={s.k}><strong>{s.k}</strong><span>{s.v}</span></li>)}</ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="login-h">
        <div className="wrap split">
          <div className="prose">
            <h2 id="login-h">Your VA never needs your Amazon login</h2>
            <p style={{ marginTop: 22 }}>Your VA works through a user account you set up and control in Seller Central. You decide what they can see and change, and you can remove their access whenever you want.</p>
            <p>If you&apos;d rather hand over your own login, that&apos;s your call.</p>
          </div>
          <div className="perm">
            <div className="perm-head"><strong>Example: a VA&apos;s user account</strong><span className="tag">illustrative</span></div>
            <table>
              <thead className="sr-only"><tr><th>Area</th><th>Access</th></tr></thead>
              <tbody>
                {permissions.map((p) => (
                  <tr key={p.area}><th scope="row">{p.area}</th><td><span className={p.ok ? "yes" : "no"}><Icon name={p.ok ? "check" : "x"} />{p.text}</span></td></tr>
                ))}
              </tbody>
            </table>
            <p className="perm-foot">You choose these settings. You can remove access whenever you want.</p>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="more-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="more-h">More Amazon help</h2>
            <p>Need focused work on listings, search or ads? These services cover one job each.</p>
          </div>
          <ServiceList items={amazonServices} />
        </div>
      </section>

      <section className="sec" aria-labelledby="how-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="how-h">How to hire an Amazon VA with Keach</h2></div>
          <PlanStrip />
        </div>
      </section>

      <section className="sec" aria-labelledby="price-h">
        <div className="wrap pricing">
          <div>
            <h2 id="price-h">Amazon VA pricing</h2>
            <div style={{ marginTop: 28 }}><span className="price-from">From</span><p className="price-big">$6.99<small>/hr</small></p></div>
          </div>
          <div>
            <table className="sheet"><tbody>{priceRows.map((r) => <tr key={r.k}><th scope="row">{r.k}</th><td>{r.v}</td></tr>)}</tbody></table>
            <p className="price-note">Your rate depends on the work and the hours. There&apos;s no onboarding fee and no platform fee.</p>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="afaq-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="afaq-h">Amazon VA questions</h2></div>
          <div className="faq">{faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </div>
      </section>

      <FinalCta title="Hand off your Amazon busywork" text="Tell us your store and the tasks on a 15-minute call, and we'll quote your exact rate." />
    </>
  );
}

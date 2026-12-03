import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";

export const metadata: Metadata = {
  title: "How Much Does a Virtual Assistant Cost in 2026?",
  description: "Virtual assistant cost in 2026: typical hourly and monthly rates for direct hires, freelance marketplaces, offshore agencies and US managed services, and what to check.",
  alternates: { canonical: "/virtual-assistant-cost/" },
};

// Market ranges, not Keach prices. Source: publicly listed rates and buyer discussions reviewed in Dec 2026
// (research_notes/VA competitor SEO and conversion/). Re-check yearly.
const routes = [
  { k: "Direct hire from an overseas job board", rate: "About $3–6/hr", note: "Cheapest per hour. You do the vetting, training, payroll and replacement yourself." },
  { k: "Freelance marketplace", rate: "About $10–20/hr", note: "Fast to start. Freelancers often work for several clients, and quality varies." },
  { k: "Offshore VA agency", rate: "About $6–25/hr (often around $1,000–2,000/month full-time)", note: "The agency vets and manages the VA and usually replaces them if it doesn't work out. Check setup fees and contract terms." },
  { k: "US-based managed VA service", rate: "About $35–70/hr", note: "US-based assistants and high-touch service, at several times the offshore price." },
];

const checks = [
  "Setup, onboarding or placement fees",
  "Monthly platform or software fees",
  "Minimum hours or a minimum contract term",
  "What happens to a deposit if no VA is matched",
  "Whether replacing a VA costs extra",
  "Whether the VA works only for you or is shared across clients",
  "Notice period to cancel",
];

const hoursRows = [40, 30, 20].map((h) => ({ h, month: Math.round(h * 52 / 12) }));

export default function CostGuide() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Resources", href: "/blog/" }, { name: "VA cost guide", href: "/virtual-assistant-cost/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>How much does a virtual assistant cost?</h1>
          <p className="lede">Virtual assistant rates run from about $3 to $70 an hour. Where you land depends on how you hire, where the VA is based and how much management you want to do yourself.</p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="routes-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="routes-h">Typical rates by hiring route</h2>
            <p>Market ranges from publicly listed rates and buyer discussions, December 2026. Rates vary by role and experience.</p>
          </div>
          <ul className="facts">{routes.map((r) => <li key={r.k}><strong>{r.k}</strong><span><b>{r.rate}.</b> {r.note}</span></li>)}</ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="month-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="month-h">Turn an hourly rate into a monthly cost</h2>
            <p style={{ marginTop: 22 }}>Multiply the hourly rate by the hours per week, then by 52 weeks, then divide by 12. A full-time VA works about 173 hours a month.</p>
          </div>
          <table className="sheet">
            <thead><tr><th scope="col">Hours a week</th><th scope="col" style={{ textAlign: "left" }}>Hours a month</th></tr></thead>
            <tbody>{hoursRows.map((r) => <tr key={r.h}><th scope="row">{r.h}</th><td>About {r.month}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="sec" aria-labelledby="check-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="check-h">What to check before you compare prices</h2>
            <p style={{ marginTop: 22 }}>The hourly rate is only part of the cost. Ask every company you&apos;re comparing about these.</p>
          </div>
          <ul className="gets">{checks.map((c) => <li key={c}><span>{c}</span></li>)}</ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="keach-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="keach-h">What Keach costs</h2>
            <p style={{ marginTop: 22 }}>Keach VAs start from $6.99/hr. Your rate depends on the role and the hours, and we quote it on a 15-minute call before you pay anything.</p>
            <p>There&apos;s no onboarding fee and no platform fee, billing is month-to-month, and replacing your VA is free. Our VAs are based in South Asia and work your US business hours.</p>
            <p><Link href="/pricing/">See full pricing</Link></p>
          </div>
          <div className="summary">
            <h3 style={{ fontSize: 20 }}>Full-time at the starting rate</h3>
            <p className="price-big" style={{ fontSize: 64, marginTop: 10 }}><small>from about </small>$1,210<small>/month</small></p>
            <p className="caveat">40 hrs/week × 52 weeks ÷ 12 × $6.99. Your exact rate depends on the role and hours.</p>
          </div>
        </div>
      </section>

      <FinalCta title="Get your exact rate" text="Tell us the role and hours on a 15-minute call and we'll quote it before you pay anything." />
    </>
  );
}

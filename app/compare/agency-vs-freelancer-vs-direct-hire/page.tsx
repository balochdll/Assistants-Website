import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";

export const metadata: Metadata = {
  title: "VA Agency vs Freelancer vs Direct Hire: Which Fits?",
  description: "Hiring a virtual assistant through an agency, a freelance marketplace or directly: what each costs you in money, time and risk, and how to choose.",
  alternates: { canonical: "/compare/agency-vs-freelancer-vs-direct-hire/" },
};

const rows = [
  { k: "Who finds and vets the VA", agency: "The agency", free: "You, from profiles and reviews", direct: "You, from applications" },
  { k: "Who trains them", agency: "Usually the agency, before placement", free: "You", direct: "You" },
  { k: "If they quit or don't work out", agency: "The agency replaces them", free: "You start the search again", direct: "You start the search again" },
  { k: "Dedicated to you?", agency: "Ask; good agencies say yes", free: "Often working for several clients", direct: "Yes, if you hire full-time" },
  { k: "Payroll and admin", agency: "Handled by the agency", free: "Through the marketplace", direct: "Yours to arrange" },
  { k: "Typical cost", agency: "Mid-range per hour", free: "Mid-range per hour, varies widely", direct: "Lowest per hour" },
];

export default function Compare() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Resources", href: "/blog/" }, { name: "Agency vs freelancer vs direct hire", href: "/compare/agency-vs-freelancer-vs-direct-hire/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>VA agency, freelancer or direct hire?</h1>
          <p className="lede">All three can get you a good virtual assistant. The difference is who does the vetting, training and replacing, and how much of your time that takes.</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="cmp-h">
        <div className="wrap">
          <h2 id="cmp-h" className="sr-only">Side-by-side comparison</h2>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Comparison table, scrolls sideways on small screens" tabIndex={0}>
            <table className="sheet" style={{ minWidth: 720 }}>
              <caption className="sr-only">VA agency, freelance marketplace and direct hire compared</caption>
              <thead><tr><th scope="col"></th><th scope="col">VA agency</th><th scope="col">Freelance marketplace</th><th scope="col">Direct hire</th></tr></thead>
              <tbody>{rows.map((r) => <tr key={r.k}><th scope="row">{r.k}</th><td>{r.agency}</td><td>{r.free}</td><td>{r.direct}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="price-note">For typical hourly rates on each route, see our <Link href="/virtual-assistant-cost/">VA cost guide</Link>.</p>
        </div>
      </section>
      <section className="sec" aria-labelledby="pick-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="pick-h">How to choose</h2>
            <p style={{ marginTop: 22 }}><strong>Hire directly</strong> if you already have written processes, time to interview and train, and a plan for when someone leaves.</p>
            <p><strong>Use a marketplace</strong> for short, well-defined projects where a freelancer juggling clients isn&apos;t a problem.</p>
            <p><strong>Use an agency</strong> if you want one dedicated person quickly, someone else to vet and train them, and a replacement if it doesn&apos;t work out.</p>
          </div>
          <div className="summary">
            <h3 style={{ fontSize: 20 }}>How Keach works</h3>
            <ul className="gets" style={{ marginTop: 12 }}>
              <li><span>One dedicated VA, trained for your kind of work</span></li>
              <li><span>Background-checked, English- and skills-tested, trained before placement</span></li>
              <li><span>Free replacement, any time, and a named account manager</span></li>
              <li><span>From $6.99/hr, month-to-month, no onboarding fee</span></li>
            </ul>
            <p style={{ marginTop: 16 }}><Link href="/how-it-works/">How it works</Link></p>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

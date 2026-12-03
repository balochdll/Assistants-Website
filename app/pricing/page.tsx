import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { faqs, priceRows } from "@/content/home";

export const metadata: Metadata = {
  title: "Virtual Assistant Pricing: From $6.99/hr, Month-to-Month",
  description: "Keach virtual assistant pricing: from $6.99/hr, full-time or part-time, no onboarding or platform fees, month-to-month. Your exact rate is quoted before you pay.",
  alternates: { canonical: "/pricing/" },
};

// From-figure only: 40 hrs x 52 weeks / 12 months at the starting rate.
const monthlyFrom = Math.round((40 * 52 / 12) * 6.99 / 10) * 10;

const notCharged = [
  { k: "Onboarding fee", v: "None" },
  { k: "Platform or software fee", v: "None" },
  { k: "Replacing your VA", v: "Free, any time, as often as you need" },
  { k: "Contract", v: "None. Month-to-month, with one month's notice to cancel" },
];

const trial = [
  { k: "Length", v: "3 days, depending on the role and VA availability" },
  { k: "Deposit", v: "A small deposit ($100–200) verifies your payment method" },
  { k: "If it works out", v: "The deposit is credited to your first bill" },
  { k: "If it doesn't", v: "We refund the deposit if the trial doesn't work out and you'd rather not try another VA" },
];

const pricingFaqs = faqs.filter((f) => /cost|contract|trial|fit/i.test(f.q));

export default function Pricing() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Pricing", href: "/pricing/" }]} /></div>
      <section className="page-hero">
        <div className="wrap pricing">
          <div>
            <h1>Virtual assistant pricing</h1>
            <p className="lede">Every VA starts from $6.99/hr. Your rate depends on the role and the hours, and you get it on a 15-minute call before you pay anything.</p>
          </div>
          <div>
            <span className="price-from">From</span>
            <p className="price-big">$6.99<small>/hr</small></p>
            <p className="price-note">A full-time VA at the starting rate works out from about ${monthlyFrom.toLocaleString("en-US")} a month. Your exact rate depends on the role and hours.</p>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="hours-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <h2 id="hours-h">Hours and billing</h2>
            <table className="sheet" style={{ marginTop: 24 }}>
              <tbody>{priceRows.map((r) => <tr key={r.k}><th scope="row">{r.k}</th><td>{r.v}</td></tr>)}</tbody>
            </table>
            <p className="price-note">A VA usually starts within a week of your call.</p>
          </div>
          <div>
            <h2>What you don&apos;t pay for</h2>
            <table className="sheet" style={{ marginTop: 24 }}>
              <tbody>{notCharged.map((r) => <tr key={r.k}><th scope="row">{r.k}</th><td>{r.v}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="trial-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="trial-h">The 3-day free trial</h2>
            <p style={{ marginTop: 22 }}>Try your VA on real work before you commit. Each VA is trained for one kind of work, so tell us the role you need and we&apos;ll match you.</p>
          </div>
          <ul className="facts">{trial.map((t) => <li key={t.k}><strong>{t.k}</strong><span>{t.v}</span></li>)}</ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="pfaq-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="pfaq-h">Pricing questions</h2></div>
          <div className="faq">
            {pricingFaqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="final" aria-labelledby="pfinal-h">
        <div className="wrap">
          <h2 id="pfinal-h">Get your exact rate</h2>
          <p>Tell us the role and hours on a 15-minute call and we&apos;ll quote your rate.</p>
          <div className="actions"><Link className="btn btn-light" href="/book-a-call/">Book a 15-min call</Link></div>
        </div>
      </section>
    </>
  );
}

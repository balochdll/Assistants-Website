import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import PlanStrip from "@/components/PlanStrip";
import { gets } from "@/content/home";

export const metadata: Metadata = {
  title: "How Hiring a Virtual Assistant Works",
  description: "How Keach matches you with a trained, specialist VA: a 15-minute call, a match usually within a week, a 3-day trial, then month-to-month with a weekly report.",
  alternates: { canonical: "/how-it-works/" },
};

const vetting = [
  { k: "Background check", v: "Every VA, before placement" },
  { k: "Education", v: "College-educated" },
  { k: "English", v: "Spoken and written English tested" },
  { k: "Skills", v: "A role-specific skills test" },
  { k: "Training", v: "Keach trains every VA before placement" },
];

export default function HowItWorks() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "How it works", href: "/how-it-works/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>How hiring a VA with Keach works</h1>
          <p className="lede">A 15-minute call, a trained specialist usually within a week, a 3-day trial, then month-to-month. You get a named account manager and a weekly report the whole way through.</p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="steps-h">
        <div className="wrap"><div className="sec-head"><h2 id="steps-h">The four steps</h2></div><PlanStrip /></div>
      </section>

      <section className="sec" aria-labelledby="spec-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="spec-h">One VA, one kind of work</h2>
            <p style={{ marginTop: 22 }}>Each VA is trained for one kind of work: ecommerce, bookkeeping, sales calls or marketing. All of them can pick up light admin. If you need two kinds of work, you work with a VA for each.</p>
          </div>
          <div>
            <h2 id="vet-h">How we vet and train</h2>
            <ul className="facts" style={{ marginTop: 24 }}>{vetting.map((t) => <li key={t.k}><strong>{t.k}</strong><span>{t.v}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="login-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="login-h">Your VA never needs your Amazon login</h2>
            <p style={{ marginTop: 22 }}>On Amazon, your VA works through a user account you set up and control in Seller Central, and you can remove access whenever you want. Sharing your own login is always your choice. Selling on Walmart or Shopify? Ask us how access works on your store.</p>
          </div>
          <div>
            <h2 id="after-h">After you start</h2>
            <ul className="gets" style={{ marginTop: 24 }}>{gets.map((g) => <li key={g.title}><strong>{g.title}</strong><span>{g.text}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="final" aria-labelledby="hfinal-h">
        <div className="wrap">
          <h2 id="hfinal-h">Start with a 15-minute call</h2>
          <p>We scope the work, confirm the hours and quote your exact rate. <Link href="/pricing/" style={{ color: "#fff" }}>See pricing</Link></p>
          <div className="actions"><Link className="btn btn-light" href="/book-a-call/">Book a 15-min call</Link></div>
        </div>
      </section>
    </>
  );
}

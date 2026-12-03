import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";

export const metadata: Metadata = {
  title: "Virtual Assistant Free Trial: Try Your VA for 3 Days",
  description: "Try your Keach virtual assistant free for 3 days. A small refundable deposit verifies your payment method; it's credited to your first bill if you continue.",
  alternates: { canonical: "/free-trial/" },
};

const steps = [
  { k: "1. Book a 15-minute call", v: "Tell us the role, the tasks and the hours. Ask for the trial on the call." },
  { k: "2. Verify a payment method", v: "A small deposit ($100–200) verifies your payment method." },
  { k: "3. Work with your VA for 3 days", v: "Give them real tasks so you can judge the fit." },
  { k: "4. Decide", v: "Keep going and the deposit is credited to your first bill. If it doesn't work out and you'd rather not try another VA, we refund the deposit." },
];

export default function FreeTrial() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Free trial", href: "/free-trial/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>Try your VA free for 3 days</h1>
          <p className="lede">See how your VA works on your real tasks before you commit. Trials depend on the role and VA availability.</p>
          <p style={{ marginTop: 24 }}><Link className="btn btn-primary" href="/book-a-call/">Book a 15-min call</Link></p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="steps-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="steps-h">How the trial works</h2>
            <p style={{ marginTop: 22 }}>Not the right fit during the trial? We can replace your VA, free.</p>
          </div>
          <ul className="facts">{steps.map((s) => <li key={s.k}><strong>{s.k}</strong><span>{s.v}</span></li>)}</ul>
        </div>
      </section>
      <section className="sec" aria-labelledby="after-h">
        <div className="wrap prose" style={{ maxWidth: 860 }}>
          <h2 id="after-h">After the trial</h2>
          <p style={{ marginTop: 22 }}>You continue month-to-month from $6.99/hr, billed monthly in advance (or weekly if you prefer), with one month&apos;s notice to cancel. Your exact rate depends on the role and hours and is quoted before you pay anything. <Link href="/pricing/">See pricing</Link></p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

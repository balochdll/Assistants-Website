import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";
import { faqs } from "@/content/home";
import { business } from "@/content/site";

export const metadata: Metadata = {
  title: "Virtual Assistant FAQ: Cost, Trial, Contracts and More",
  description: "Answers to the questions business owners ask before hiring a Keach virtual assistant: cost, contracts, the 3-day trial, logins, where VAs are based and more.",
  alternates: { canonical: "/faq/" },
};

type Qa = { q: string; a: string; link?: { label: string; href: string } };
const byQ = (q: string) => faqs.find((f) => f.q === q)!;

// Each answer stays short and points to the page that covers it in depth.
const groups: { title: string; items: Qa[] }[] = [
  { title: "Cost and billing", items: [
    { ...byQ("How much does a virtual assistant cost?"), link: { label: "See pricing", href: "/pricing/" } },
    byQ("Is there a contract?"),
    { q: "How is billing done?", a: "Monthly in advance, or weekly if you prefer. There's no onboarding fee and no platform fee.", link: { label: "See pricing", href: "/pricing/" } },
    { q: "Is a virtual assistant worth it?", a: "It depends on how many hours of repeat work you hand off and what your own time is worth. Our cost guide shows how to work out the monthly cost and what to compare.", link: { label: "Read the VA cost guide", href: "/virtual-assistant-cost/" } },
  ] },
  { title: "Trial and getting started", items: [
    { ...byQ("Is there a free trial?"), link: { label: "How the free trial works", href: "/free-trial/" } },
    { q: "How fast can a VA start?", a: "A VA usually starts within a week of your call.", link: { label: "How it works", href: "/how-it-works/" } },
    byQ("What if my VA isn't a good fit?"),
  ] },
  { title: "Your VA", items: [
    byQ("Can one VA do everything?"),
    byQ("Where are your VAs based?"),
    { q: "How are VAs vetted?", a: "Every VA is background-checked, college-educated and has passed an English test and a role-specific skills test. Keach trains them before placement.", link: { label: "How we vet and train", href: "/how-it-works/" } },
    { q: "When does my VA work?", a: "Your US business hours. Your VA replies to you within 15 minutes during working hours, and you get a weekly report of what they did." },
  ] },
  { title: "Access and security", items: [
    { ...byQ("Do I need to give my VA my Amazon login?"), link: { label: "Amazon VA services", href: "/amazon-virtual-assistant-services/" } },
    { q: "What about Walmart or Shopify?", a: "Access depends on the store. Ask us on your call how your VA would work on your platform." },
  ] },
  { title: "About Keach", items: [
    { q: "Is Keach Assistants a real company?", a: `Yes. Keach Assistants is part of ${business.parent}, launched in Houston in 2023, with an office at ${business.street}, ${business.city}. You can read our reviews on Google, Clutch and Trustpilot.`, link: { label: "About Keach", href: "/about-us/" } },
    byQ("Do you hire VAs through this website?"),
  ] },
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Faq() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <div className="wrap"><Breadcrumbs items={[{ name: "FAQ", href: "/faq/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>Questions owners ask before hiring a VA</h1>
          <p className="lede">Short answers, with links to the pages that go deeper. Can&apos;t find yours? Ask us on a 15-minute call.</p>
        </div>
      </section>
      {groups.map((g, i) => (
        <section className="sec" style={i === 0 ? { paddingTop: 0 } : undefined} key={g.title} aria-labelledby={`g${i}`}>
          <div className="wrap">
            <div className="sec-head"><h2 id={`g${i}`}>{g.title}</h2></div>
            <div className="faq">
              {g.items.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}{f.link && <> <Link href={f.link.href}>{f.link.label}</Link></>}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ))}
      <FinalCta />
    </>
  );
}

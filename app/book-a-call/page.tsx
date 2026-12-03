import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CALENDLY_URL, business } from "@/content/site";
import { roles, type RoleKey } from "@/content/home";

export const metadata: Metadata = {
  title: "Book a 15-minute call",
  description: "Book a 15-minute call with Keach Assistants to scope your tasks and hours and get an exact rate.",
  alternates: { canonical: "/book-a-call/" },
  robots: { index: false }, // conversion step, not a search landing page
};

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function BookACall({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const role = roles[one(q.role) as RoleKey];
  const hours = one(q.hours) === "part" ? "Part-time, 20+ hrs/week" : one(q.hours) === "full" ? "Full-time, 40 hrs/week" : "";
  const email = one(q.email);

  // Calendly prefills email and the first custom question (a1) from the homepage form.
  const cal = CALENDLY_URL
    ? `${CALENDLY_URL}?${new URLSearchParams({ hide_gdpr_banner: "1", ...(email && { email }), ...(role && { a1: `${role.label} VA${hours ? `, ${hours}` : ""}` }) })}`
    : "";

  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Book a call", href: "/book-a-call/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>Book your 15-minute call</h1>
          <p className="lede">Tell us the tasks, the tools and the hours you need covered. We&apos;ll give you an exact rate on the call, before you pay anything.</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            {cal ? (
              <iframe className="cal" src={cal} title="Book a 15-minute call with Keach Assistants" />
            ) : (
              <div className="cal-ph photo-ph" role="img" aria-label="Placeholder: booking calendar">
                PLACEHOLDER<br />Calendly booking calendar<br />(link to be supplied)
              </div>
            )}
          </div>
          <div className="summary">
            <h2 style={{ fontSize: 24 }}>Your request</h2>
            {role || hours || email ? (
              <dl>
                {role && <><dt>VA type</dt><dd>{role.label}</dd></>}
                {hours && <><dt>Hours</dt><dd>{hours}</dd></>}
                {email && <><dt>Email</dt><dd>{email}</dd></>}
              </dl>
            ) : (
              <p className="caveat">Pick a time and tell us what you need on the call.</p>
            )}
            <ul className="gets" style={{ marginTop: 22 }}>
              <li><strong>On the call</strong><span>We scope the work, confirm the hours and quote your exact rate.</span></li>
              <li><strong>Want to try first?</strong><span>Ask for the 3-day free trial. A small refundable deposit verifies your payment method. Trials depend on the role and VA availability.</span></li>
              <li><strong>Rather talk now?</strong><span>Call <a href={business.phoneHref}>{business.phone}</a>, {business.hours}.</span></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

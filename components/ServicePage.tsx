import Link from "next/link";
import Breadcrumbs from "./Breadcrumbs";
import FinalCta from "./FinalCta";
import Icon from "./Icon";
import ServiceList from "./ServiceList";
import { SITE_URL } from "@/content/site";
import { ldScript } from "@/content/schema";
import { permissions, priceRows } from "@/content/home";
import { amazonServices, businessServices, marketingServices, marketplaceServices, resellerServices, staffAug, type Service } from "@/content/services";
import type { ServicePageData } from "@/lib/servicePages";

const hubs = {
  ecommerce: { name: "Ecommerce VAs", href: "/ecommerce-virtual-assistant-services/" },
  reseller: { name: "Reseller VAs", href: "/reseller-virtual-assistant-services/" },
  amazon: { name: "Amazon VA", href: "/amazon-virtual-assistant-services/" },
  business: { name: "Business VAs", href: "/virtual-assistant-for-small-business/" },
  marketing: { name: "Business VAs", href: "/virtual-assistant-for-small-business/" },
  staff: { name: "Services", href: "/services/" },
} as const;

const siblings: Record<ServicePageData["group"], Service[]> = {
  ecommerce: marketplaceServices, reseller: resellerServices, amazon: amazonServices,
  business: businessServices, marketing: marketingServices, staff: [staffAug],
};

// Every carried-over service page uses this one layout so facts and structure stay consistent.
export default function ServicePage({ s }: { s: ServicePageData }) {
  const hub = hubs[s.group];
  const crumbs = [{ name: "Services", href: "/services/" }, ...(hub.href === "/services/" ? [] : s.group === "reseller" || s.group === "amazon" ? [hubs.ecommerce, hub] : [hub]), { name: s.h1, href: s.path }];
  const related = siblings[s.group].filter((x) => x.href !== s.path);
  const book = `/book-a-call/${s.role ? `?role=${s.role}` : ""}`;
  const staff = s.group === "staff"; // technical roles: owner hasn't confirmed trial, vetting or report terms apply
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.h1,
    description: s.description,
    provider: { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "Keach Assistants", url: `${SITE_URL}/` },
    areaServed: "US",
    url: `${SITE_URL}${s.path}`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(ld)} />
      <div className="wrap"><Breadcrumbs items={crumbs} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>{s.h1}</h1>
          <p className="lede">{s.lede}</p>
          <p style={{ marginTop: 24, display: "flex", gap: "14px 22px", flexWrap: "wrap", alignItems: "center" }}>
            <Link className="btn btn-primary" href={book}>Book a 15-min call</Link>
            <Link href="/pricing/">See pricing</Link>
          </p>
        </div>
      </section>

      {s.tasks.length > 0 && (
        <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="tasks-h">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div className="prose">
              <h2 id="tasks-h">{staff ? "Roles we place" : "Typical tasks for this role"}</h2>
              {!staff && <p style={{ marginTop: 22 }}>Your VA specializes in this kind of work and can also pick up light admin. For other kinds of work, you work with a specialist VA for each.</p>}
            </div>
            <ul className="tasks">{s.tasks.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>
      )}

      {s.sections.map((sec) => (
        <section className="sec" key={sec.h2}>
          <div className="wrap prose" style={{ maxWidth: 860 }}>
            <h2>{sec.h2}</h2>
            {sec.paras?.map((p, i) => <p key={i} style={i === 0 ? { marginTop: 22 } : undefined}>{p}</p>)}
            {sec.list && <ul className="gets" style={{ marginTop: 20 }}>{sec.list.map((l) => <li key={l}><span>{l}</span></li>)}</ul>}
          </div>
        </section>
      ))}

      {s.amazonLogin && (
        <section className="sec" aria-labelledby="login-h">
          <div className="wrap split">
            <div className="prose">
              <h2 id="login-h">Your VA never needs your Amazon login</h2>
              <p style={{ marginTop: 22 }}>Your VA works through a user account you set up and control in Seller Central, and you can remove access whenever you want. Sharing your own login is your choice.</p>
            </div>
            <div className="perm">
              <div className="perm-head"><strong>Example: a VA&apos;s user account</strong><span className="tag">illustrative</span></div>
              <table>
                <thead className="sr-only"><tr><th>Area</th><th>Access</th></tr></thead>
                <tbody>{permissions.map((p) => <tr key={p.area}><th scope="row">{p.area}</th><td><span className={p.ok ? "yes" : "no"}><Icon name={p.ok ? "check" : "x"} />{p.text}</span></td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {!staff && (
        <section className="sec" aria-labelledby="how-h">
          <div className="wrap prose" style={{ maxWidth: 860 }}>
            <h2 id="how-h">How hiring works</h2>
            <p style={{ marginTop: 22 }}>Book a 15-minute call, get matched with a trained VA usually within a week, try them free for 3 days, then keep going month-to-month. <Link href="/how-it-works/">See every step</Link></p>
          </div>
        </section>
      )}

      {s.group === "staff" ? (
        <section className="sec" aria-labelledby="price-h">
          <div className="wrap prose" style={{ maxWidth: 860 }}>
            <h2 id="price-h">Pricing</h2>
            <p style={{ marginTop: 22 }}>Technical roles are priced per role and seniority. Tell us the role on a 15-minute call and we&apos;ll quote the rate before you pay anything.</p>
          </div>
        </section>
      ) : (
      <section className="sec" aria-labelledby="price-h">
        <div className="wrap pricing">
          <div>
            <h2 id="price-h">Pricing</h2>
            <div style={{ marginTop: 28 }}><span className="price-from">From</span><p className="price-big">$6.99<small>/hr</small></p></div>
          </div>
          <div>
            <table className="sheet"><tbody>{priceRows.map((r) => <tr key={r.k}><th scope="row">{r.k}</th><td>{r.v}</td></tr>)}</tbody></table>
            <p className="price-note">Your rate depends on the role and the hours, and you get it before you pay anything. There&apos;s no onboarding fee and no platform fee.</p>
          </div>
        </div>
      </section>
      )}

      {s.faqs.length > 0 && (
        <section className="sec" aria-labelledby="sfaq-h">
          <div className="wrap">
            <div className="sec-head"><h2 id="sfaq-h">Questions</h2></div>
            <div className="faq">{s.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="sec" aria-labelledby="rel-h">
          <div className="wrap">
            <div className="sec-head"><h2 id="rel-h">Related services</h2></div>
            <ServiceList items={related} />
          </div>
        </section>
      )}

      <FinalCta risk={!staff} />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroForm from "@/components/HeroForm";
import Icon from "@/components/Icon";
import PlanStrip from "@/components/PlanStrip";
import { SITE_URL, business, fullAddress } from "@/content/site";
import { ldScript, orgLd } from "@/content/schema";
import { faqs, gets, marketplaces, permissions, priceRows, promises, report, resellerFlow } from "@/content/home";

export const metadata: Metadata = {
  title: { absolute: "Virtual Assistant Company for Sellers & Small Business | Keach" },
  description: "Dedicated, trained virtual assistants for Amazon sellers, resellers and small businesses. From $6.99/hr, month-to-month, managed from Houston. Book a call.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Virtual assistants for sellers and small businesses | Keach Assistants",
    description: "Dedicated, trained VAs from $6.99/hr, month-to-month, managed from Houston.",
    url: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    orgLd,
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: business.name, publisher: { "@id": `${SITE_URL}/#org` } },
    { "@type": "WebPage", "@id": `${SITE_URL}/#home`, url: `${SITE_URL}/`, name: "Virtual Assistant Company for Sellers & Small Business", isPartOf: { "@id": `${SITE_URL}/#site` }, about: { "@id": `${SITE_URL}/#org` } },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(jsonLd)} />

      <section className="hero" aria-labelledby="h1">
        <div className="wrap">
          <HeroForm
            copy={
              <>
                <h1 id="h1">Hand off the daily grind to a trained virtual assistant</h1>
                <p className="lede">
                  For Amazon, Walmart and resale sellers, and small businesses. Get a dedicated VA trained for your kind of work: ecommerce, bookkeeping, sales calls or marketing. They work your US business hours, managed by our team in Houston, <strong>from $6.99/hr, month-to-month.</strong>
                </p>
              </>
            }
          />
          <div className="promises">
            <ul>{promises.map((p) => <li key={p.text}><Icon name={p.icon} />{p.text}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="safe-h">
        <div className="wrap split">
          <div className="prose">
            <h2 id="safe-h">Your VA never needs your Amazon login</h2>
            <p style={{ marginTop: 22 }}>On Amazon, your VA works through a user account you set up and control in Seller Central. You decide what they can see and change, and you can remove their access whenever you want.</p>
            <p>If you&apos;d rather hand over your own login, that&apos;s your call. Selling on Walmart or Shopify? Ask us how access works on your store.</p>
            <p><Link href="/amazon-virtual-assistant-services/">See our Amazon virtual assistant services</Link></p>
          </div>
          <div className="perm">
            <div className="perm-head"><strong>Example: a VA&apos;s user account</strong><span className="tag">illustrative</span></div>
            <table>
              <thead className="sr-only"><tr><th>Area</th><th>Access</th></tr></thead>
              <tbody>
                {permissions.map((p) => (
                  <tr key={p.area}>
                    <th scope="row">{p.area}</th>
                    <td><span className={p.ok ? "yes" : "no"}><Icon name={p.ok ? "check" : "x"} />{p.text}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="perm-foot">You choose these settings. You can remove access whenever you want.</p>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="paths-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="paths-h">What do you need covered?</h2>
            <p>Keach Assistants is a Houston virtual assistant company. We place trained VAs with online sellers and with small businesses, and each side gets its own specialists.</p>
          </div>
          <div className="paths">
            <article className="path">
              <h3>I sell online</h3>
              <p className="platforms">Amazon, Walmart and Shopify stores. eBay, Poshmark, Mercari, Whatnot and Etsy resellers.</p>
              <div className="strip" aria-hidden="true">
                {["Buyer messages", "Listings", "Inventory", "Crosslisting"].map((t) => <div className="blk va" key={t}><span>{t}</span></div>)}
              </div>
              <p>Your VA answers buyer messages, updates listings, checks inventory and keeps your store moving.</p>
              <Link className="go" href="/ecommerce-virtual-assistant-services/">See ecommerce virtual assistant services <Icon name="arrow" /></Link>
            </article>
            <article className="path">
              <h3>I run a business</h3>
              <p className="platforms">Bookkeeping, real estate, cold calling, admin, executive support, data entry and marketing.</p>
              <div className="strip" aria-hidden="true">
                {["Bookkeeping VA", "Sales VA", "Admin VA", "Marketing VA"].map((t) => <div className="blk va" key={t}><span>{t}</span></div>)}
              </div>
              <p>Pick the specialist you need: a bookkeeping VA for the books, a sales VA for the call list, an admin VA for the inbox and calendar.</p>
              <Link className="go" href="/virtual-assistant-for-small-business/">See business VAs <Icon name="arrow" /></Link>
            </article>
          </div>
          <p className="aside-link">Need developers or technical staff? <Link href="/staff-augmentation-services/">See staff augmentation</Link></p>
        </div>
      </section>

      <section className="sec" aria-labelledby="resell-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="resell-h">You take the photos. Your VA does the listing.</h2>
            <p>Send the photos and your notes. Your VA writes the title and description, fills the item specifics, and lists or crosslists. They can run the crosslisting tools you already pay for, delist sold items and keep your inventory sheet current.</p>
          </div>
          <ol className="flow">
            {resellerFlow.map((f) => <li className={f.va ? "va" : "you"} key={f.text}><span className="who">{f.who}</span><strong>{f.text}</strong></li>)}
          </ol>
          <div className="markets" aria-label="Platforms">{marketplaces.map((m) => <span key={m}>{m}</span>)}</div>
          <p className="aside-link"><Link href="/reseller-virtual-assistant-services/">See reseller virtual assistant services</Link></p>
        </div>
      </section>

      <section className="sec" aria-labelledby="how-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="how-h">How to hire a virtual assistant with Keach</h2></div>
          <PlanStrip />
          <div className="center-cta"><Link className="btn btn-primary" href="/book-a-call/">Book a 15-min call</Link></div>
        </div>
      </section>

      <section className="sec" aria-labelledby="gets-h">
        <div className="wrap split">
          <div>
            <h2 id="gets-h">Built so you&apos;re not managing alone</h2>
            <ul className="gets" style={{ marginTop: 28 }}>
              {gets.map((g) => <li key={g.title}><strong>{g.title}</strong><span>{g.text}</span></li>)}
            </ul>
          </div>
          <div className="report">
            <div className="report-head"><strong>Weekly report: ecommerce VA</strong><span>Sample · illustrative data</span></div>
            <table>
              <thead><tr><th scope="col">Task</th><th scope="col">Day</th><th scope="col">Status</th></tr></thead>
              <tbody>
                {report.map((r) => (
                  <tr key={r.task}><td>{r.task}</td><td>{r.day}</td><td><span className="done"><Icon name="check" />Done</span></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec" id="pricing" aria-labelledby="price-h">
        <div className="wrap pricing">
          <div>
            <h2 id="price-h">Simple pricing, quoted before you start</h2>
            <div style={{ marginTop: 28 }}><span className="price-from">From</span><p className="price-big">$6.99<small>/hr</small></p></div>
          </div>
          <div>
            <table className="sheet">
              <tbody>{priceRows.map((r) => <tr key={r.k}><th scope="row">{r.k}</th><td>{r.v}</td></tr>)}</tbody>
            </table>
            <p className="price-note">Your rate depends on the role and the hours. There&apos;s no onboarding fee and no platform fee.</p>
            <div className="price-actions"><Link className="btn btn-primary" href="/book-a-call/">Get my exact rate</Link><Link href="/pricing/">See full pricing</Link></div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="where-h">
        <div className="wrap split">
          <div className="prose">
            <h2 id="where-h">Where our VAs work from</h2>
            <p style={{ marginTop: 22 }}>Keach is run from our office at {fullAddress}. Our VAs are based in South Asia and work your US business hours.</p>
            <p>That&apos;s how we keep rates from $6.99/hr while giving you a Houston team to call when you need us. <Link href="/virtual-assistant-houston/">Visit our Houston office page</Link></p>
          </div>
          <div className="band-wrap" aria-label="Your VA's working hours across a 24-hour day">
            <strong>Your day, US Central time</strong>
            <div className="band"><div className="on">VA: 9am–6pm</div></div>
            <div className="band-scale" aria-hidden="true"><span>12am</span><span>6am</span><span>12pm</span><span>6pm</span><span>12am</span></div>
            <div className="band-legend">
              <div><strong>Keach office, Houston</strong>{business.hours}</div>
              <div><strong>Your VA</strong>Works your US business hours. Hours shown are an example.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="who-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="who-h">A Houston company you can call</h2></div>
          <div className="founder">
            <Image className="founder-photo" src="/aman-ullah-baloch.png" alt="Aman Ullah Baloch, founder of Keach Assistants" width={417} height={417} />
            <div>
              <h3>{business.founder}</h3>
              <p className="role">Founder and CEO</p>
              <p className="story">Aman moved to Houston from New York in 2015 and studied business marketing at the University of Houston-Downtown. Our team started working together as freelancers around 2020 and launched Keach Assistants in Houston in 2023.</p>
              <div className="reviews" aria-label="Review profiles">
                <span>See what clients say on</span>
                {business.reviews.map((r) => <a key={r.name} href={r.href}>{r.name}</a>)}
              </div>
              <div className="ph-stack"><span className="ph">PLACEHOLDER: live Google rating and count, pulled from the profile</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="faq-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="faq-h">Questions owners ask us</h2></div>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}{f.link && <> <Link href={f.link.href}>{f.link.label}</Link></>}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final" aria-labelledby="final-h">
        <div className="wrap">
          <h2 id="final-h">Tell us what&apos;s eating your week</h2>
          <p>A 15-minute call is enough to scope the tasks and hours and give you an exact rate.</p>
          <div className="actions">
            <Link className="btn btn-light" href="/book-a-call/">Book a 15-min call</Link>
            <a className="phone" href={business.phoneHref}><Icon name="phone" />Call {business.phone}</a>
          </div>
          <p className="risk">Month-to-month, free replacement, and your trial deposit back if it&apos;s not a fit.</p>
        </div>
      </section>
    </>
  );
}

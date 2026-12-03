import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";
import { competitors, getCompetitor } from "@/content/competitors";

export const dynamicParams = false;
export const generateStaticParams = () => competitors.map((c) => ({ competitor: c.slug }));

type Props = { params: Promise<{ competitor: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCompetitor((await params).competitor);
  if (!c) return {};
  return {
    title: `${c.name} Alternative: How Keach Assistants Compares`,
    description: `Looking for a ${c.name} alternative? Prices, fees, trial, notice period and replacement terms compared side by side, from each company's own pages (${c.checked}).`,
    alternates: { canonical: `/compare/${c.slug}/` },
  };
}

export default async function CompetitorPage({ params }: Props) {
  const c = getCompetitor((await params).competitor);
  if (!c) notFound();
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Compare", href: "/compare/" }, { name: `${c.name} alternative`, href: `/compare/${c.slug}/` }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>{c.name} alternative: how Keach compares</h1>
          <p className="lede">{c.summary}</p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="table-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="table-h">Side by side</h2>
            <p>From each company&apos;s own website, checked {c.checked}. Prices and terms change, so check {c.site} before you decide.</p>
          </div>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Comparison table, scrolls sideways on small screens" tabIndex={0}>
            <table className="sheet" style={{ minWidth: 680 }}>
              <caption className="sr-only">{c.name} and Keach Assistants compared</caption>
              <thead><tr><th scope="col"></th><th scope="col">{c.name}</th><th scope="col">Keach Assistants</th></tr></thead>
              <tbody>{c.rows.map((r) => <tr key={r.k}><th scope="row">{r.k}</th><td>{r.them}</td><td>{r.us}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="fit-h">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <h2 id="fit-h">{c.name} may suit you better if</h2>
            <ul className="gets" style={{ marginTop: 22 }}>{c.suitsThem.map((s) => <li key={s}><span>{s}</span></li>)}</ul>
          </div>
          <div>
            <h2>Where Keach is different</h2>
            <ul className="gets" style={{ marginTop: 22 }}>{c.differs.map((s) => <li key={s}><span>{s}</span></li>)}</ul>
            <p style={{ marginTop: 18 }}><Link href="/pricing/">See Keach pricing</Link> · <Link href="/how-it-works/">How it works</Link></p>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="src-h">
        <div className="wrap prose" style={{ maxWidth: 860 }}>
          <h2 id="src-h" style={{ fontSize: 28 }}>Sources</h2>
          <ul className="gets" style={{ marginTop: 16 }}>
            {c.sources.map((s) => <li key={s.href}><span><a href={s.href} rel="nofollow noopener">{s.label}</a> (checked {c.checked})</span></li>)}
          </ul>
          <p className="caveat" style={{ marginTop: 16 }}>{c.name} is a trademark of its owner. This page is written by Keach Assistants. Spot an error? Email us and we&apos;ll correct it.</p>
        </div>
      </section>

      <FinalCta title="Compare us on a 15-minute call" text="Tell us what you need and we'll quote your exact rate before you pay anything." />
    </>
  );
}

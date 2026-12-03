import Link from "next/link";
import { business, footerCols, fullAddress } from "@/content/site";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-cols">
          {footerCols.map((c) => (
            <div key={c.title}>
              <h2 className="fh">{c.title}</h2>
              <ul>{c.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="foot-base">
          <p>
            {business.name}, part of {business.parent} · {fullAddress} · <a href={business.phoneHref}>{business.phone}</a> ·{" "}
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </p>
          <p>Our VAs are based in South Asia and work your US business hours.</p>
          <p className="legal">Reviews: {business.reviews.map((r) => <a key={r.name} href={r.href}>{r.name}</a>)}</p>
          <p className="legal">
            <Link href="/privacy-policy/">Privacy policy</Link>
            <Link href="/terms-and-conditions/">Terms and conditions</Link>
            <span>© {new Date().getFullYear()} {business.parent}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

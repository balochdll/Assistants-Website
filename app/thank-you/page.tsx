import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank you",
  alternates: { canonical: "/thank-you/" },
  robots: { index: false }, // old form-confirmation URL, kept so existing links still land somewhere useful
};

export default function ThankYou() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <h1>Thank you</h1>
        <p className="lede">We&apos;ve got your details. If you haven&apos;t booked a time yet, pick one now and we&apos;ll scope the work and quote your exact rate.</p>
        <p style={{ marginTop: 24 }}><Link className="btn btn-primary" href="/book-a-call/">Book a 15-min call</Link></p>
      </div>
    </section>
  );
}

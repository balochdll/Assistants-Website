import Link from "next/link";

export default function FinalCta({ title = "Tell us what's eating your week", text = "A 15-minute call is enough to scope the tasks and hours and give you an exact rate.", risk = true }: { title?: string; text?: string; risk?: boolean }) {
  return (
    <section className="final" aria-label="Book a call">
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="actions"><Link className="btn btn-light" href="/book-a-call/">Book a 15-min call</Link></div>
        {risk && <p className="risk">Month-to-month, free replacement, and your trial deposit back if it&apos;s not a fit.</p>}
      </div>
    </section>
  );
}

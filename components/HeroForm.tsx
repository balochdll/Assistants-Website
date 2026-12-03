"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { ownBlocks, roles, weekBlocks, type RoleKey } from "@/content/home";

const hoursCovered = weekBlocks.reduce((n, b) => n + b.span, 0) / 2; // rows are 30 minutes

// The hero form and the example week share the chosen role, so they render together.
export default function HeroForm({ copy }: { copy: React.ReactNode }) {
  const [role, setRole] = useState<RoleKey>("ecommerce");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [replay, setReplay] = useState(0);
  const week = useRef<HTMLDivElement>(null);
  const r = roles[role];

  // Restart the hand-off wipe each time the role changes.
  useEffect(() => {
    if (!replay || !week.current) return;
    const blocks = [...week.current.querySelectorAll<HTMLElement>(".blk.va")];
    blocks.forEach((b) => b.classList.remove("va"));
    void week.current.offsetWidth;
    blocks.forEach((b) => b.classList.add("va", "lift"));
    const t = setTimeout(() => blocks.forEach((b) => b.classList.remove("lift")), 420);
    return () => clearTimeout(t);
  }, [replay]);

  const check = (v: string) => {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
    setError(ok ? "" : v.trim() ? "That email looks incomplete. Check it and try again." : "Add your email so we can send the booking link.");
    return ok;
  };

  return (
    <div className="hero-grid">
      <div className="hero-copy">{copy}</div>

      <div className="hero-form">
        <form
          className="handoff-form"
          action="/book-a-call/"
          method="get"
          noValidate
          onSubmit={(e) => { if (!check(email)) { e.preventDefault(); (e.currentTarget.elements.namedItem("email") as HTMLInputElement).focus(); } }}
        >
          <fieldset className="handoff">
            <legend>What kind of VA do you need?</legend>
            <div className="chips">
              {(Object.keys(roles) as RoleKey[]).map((k) => (
                <label className="chip" key={k}>
                  <input type="radio" name="role" value={k} checked={role === k} onChange={() => { setRole(k); setReplay((n) => n + 1); }} />
                  <span><i className="tick"><Icon name="check" /></i>{roles[k].label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="row2">
            <legend className="hrs-l">Hours</legend>
            <div className="seg">
              <label><input type="radio" name="hours" value="full" defaultChecked /><span>Full-time · 40 hrs/week</span></label>
              <label><input type="radio" name="hours" value="part" /><span>Part-time · 20+ hrs</span></label>
            </div>
          </fieldset>
          <div className="submit-row">
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com"
                value={email} aria-invalid={!!error} aria-describedby="email-err"
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                onBlur={() => email.trim() && check(email)}
              />
            </div>
            <button className="btn btn-primary" type="submit">Book my 15-min call <Icon name="arrow" /></button>
          </div>
          <p className="err" id="email-err" role="alert">{error}</p>
          <p className="caveat">
            You pick a time on the next screen. Your exact rate depends on the role and hours, and you get it before you pay anything. <Link href="/pricing/">See pricing</Link>
          </p>
        </form>
      </div>

      <figure className="week-card" aria-labelledby="week-cap">
        <div className="week-head">
          <strong id="week-cap">Your week with {r.article} {r.label === "Sales calls" ? "sales" : r.label.toLowerCase()} VA</strong>
          <span className="tag">Example week · illustrative</span>
        </div>
        <p className="hint week-hint">Each VA is trained for one kind of work. All of them can pick up light admin.</p>
        <div className="week" ref={week} aria-hidden="true">
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => <span className="day" key={d} data-col={i + 2} style={{ gridColumn: i + 2 }}>{d}</span>)}
          {["9am", "10", "11", "12pm", "1", "2", "3", "4"].map((h, i) => <span className="hr" key={h} style={{ gridRow: 2 + i * 2 }}>{h}</span>)}
          {weekBlocks.map((b, i) => (
            <div className="blk va" data-col={b.col} key={i} style={{ gridColumn: b.col, gridRow: `${b.row} / span ${b.span}` }}>
              <span className="who">Your VA</span><span>{r.tasks[b.slot]}</span>
            </div>
          ))}
          {ownBlocks.map((b, i) => (
            <div className="blk fixed" data-col={b.col} key={`o${i}`} style={{ gridColumn: b.col, gridRow: `${b.row} / span ${b.span}` }}>
              <span className="who">You</span><span>{r.own[i]}</span>
            </div>
          ))}
        </div>
        <figcaption className="week-foot">
          <span className="legend"><span><i className="l-va" />Your VA</span><span><i className="l-fixed" />Still yours</span></span>
          <span className="covered">Your VA covers <output>{hoursCovered}</output> hrs of this week</span>
        </figcaption>
      </figure>
    </div>
  );
}

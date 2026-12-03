"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { business, menus } from "@/content/site";

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Close any open menu after navigating to another page.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  // Escape or a click outside closes menus; Escape returns focus to the button.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !open) return;
      nav.current?.querySelector<HTMLButtonElement>(`[data-menu="${open}"]`)?.focus();
      setOpen(null);
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".has-menu")) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <header className={`top${mobile ? " open" : ""}`} id="top">
      <div className="wrap top-inner">
        <Link className="logo" href="/" aria-label="Keach Assistants home">
          <Image src="/keach-logo.png" alt="Keach Assistants" width={113} height={42} priority />
        </Link>
        <nav className="nav" id="nav" aria-label="Main" ref={nav}>
          {menus.map((m) =>
            m.groups ? (
              <div className={`has-menu${open === m.label ? " open" : ""}`} key={m.label}>
                <button
                  className="menu-btn"
                  data-menu={m.label}
                  aria-expanded={open === m.label}
                  onClick={() => setOpen(open === m.label ? null : m.label)}
                >
                  {m.label} <Icon name="down" />
                </button>
                <div className={`mega${m.groups.length === 1 ? " mega-sm" : ""}`}>
                  {m.groups.map((g) => (
                    <div key={g.title || m.label}>
                      {g.title && <p className="mh">{g.title}</p>}
                      <ul>
                        {g.links.map((l) => (
                          <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {m.footerLinks && (
                    <div className="all">
                      {m.footerLinks.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <Link key={m.label} href={m.links![0].href}>{m.label}</Link>
            ),
          )}
        </nav>
        <div className="top-actions">
          <a className="phone" href={business.phoneHref}><Icon name="phone" />{business.phone}</a>
          <Link className="btn btn-primary" href="/book-a-call/">Book a 15-min call</Link>
          <button className="burger" aria-expanded={mobile} aria-controls="nav" onClick={() => setMobile(!mobile)}>
            <Icon name="menu" />Menu
          </button>
        </div>
      </div>
    </header>
  );
}

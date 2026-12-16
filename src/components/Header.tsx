"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IconChevron, IconClose, IconMenu } from "./Icons";

type MenuGroup = { title: string; href: string; items: { href: string; label: string; note: string }[] };

export default function Header({ groups }: { groups: MenuGroup[] }) {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  function toggle() {
    // The panel sits outside the header (backdrop-filter would trap a fixed
    // child), so place it right under the header wherever the page is scrolled.
    setTop(Math.max(0, Math.round(headerRef.current?.getBoundingClientRect().bottom ?? 0)));
    setOpen((v) => !v);
  }

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const links = [
    { href: "/quality-assurance", label: "Quality reports" },
    { href: "/shipping", label: "Transit assurance" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];
  const current = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined);

  return (
    <>
    <header className="site-header" ref={headerRef}>
      <div className="container">
        <Link href="/" className="brand" aria-label="RGlobalstack home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-light.svg" alt="RGlobalstack" width={133} height={40} />
        </Link>

        <nav className="nav" aria-label="Main">
          <div className="nav-dd">
            <Link href="/products" className="nav-trigger" aria-haspopup="true" aria-current={current("/products")}>
              Products <IconChevron />
            </Link>
            <div className="menu" role="menu">
              {groups.map((g) => (
                <div key={g.href}>
                  <h4><Link href={g.href} style={{ padding: 0, color: "inherit" }}>{g.title}</Link></h4>
                  {g.items.map((i) => (
                    <Link key={i.href} href={i.href} role="menuitem">
                      {i.label}
                      <small>{i.note}</small>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)}>{l.label}</Link>
          ))}
        </nav>
        <Link href="/get-quote" className="btn header-cta">Get a quote</Link>

        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={toggle}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
    </header>

      <div id="mobile-nav" className={`mobile-nav${open ? " open" : ""}`} style={open ? { top } : undefined}>
        <Link href="/products">All products</Link>
        {groups.map((g) => (
          <div key={g.href}>
            <Link href={g.href}>{g.title}</Link>
            <div className="sub">
              {g.items.map((i) => (<Link key={i.href} href={i.href}>{i.label}</Link>))}
            </div>
          </div>
        ))}
        {links.map((l) => (<Link key={l.href} href={l.href}>{l.label}</Link>))}
        <Link href="/get-quote" className="btn btn-lg">Get a quote</Link>
      </div>
    </>
  );
}

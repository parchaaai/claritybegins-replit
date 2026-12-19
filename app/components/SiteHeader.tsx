"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { nav, routes, PRIMARY_CTA } from "../site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header__row">
        <Link href={routes.home} className="header__logo" aria-label="ClarityBegins home">
          <Image src="/brand/logo.png" alt="ClarityBegins" width={52} height={47} priority />
        </Link>
        <nav className={`header__nav ${open ? "is-open" : ""}`} aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href={routes.test} className="btn btn--primary btn--sm header__cta" onClick={() => setOpen(false)}>
            {PRIMARY_CTA}
          </Link>
        </nav>
        <button
          className="header__menu"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

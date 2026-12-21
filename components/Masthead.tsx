"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { L } from "./L";
import { href, asset } from "@/lib/links";
import { useClarity } from "@/lib/store";

const loop = [
  { to: "/discover", label: "Discover" },
  { to: "/careers", label: "Explore careers" },
  { to: "/try", label: "Try a career" },
  { to: "/decide", label: "Career Strategists" },
];
const quiet = [
  { to: "/schools", label: "Schools & Colleges" },
  { to: "/mentors", label: "Become a Mentor" },
  { to: "/why", label: "Why ClarityBegins" },
];

export function Masthead() {
  const [open, setOpen] = useState(false);
  const s = useClarity();
  const path = usePathname() || "/";
  const here = (to: string) => path.startsWith(to) || path.startsWith(href(to).replace(".html", ""));
  return (
    <header className="mast">
      <div className="mast__row">
        <L to="/" className="mast__logo" aria-label="ClarityBegins home">
          <img src={asset("/brand/logo.png")} alt="ClarityBegins" width={64} height={58} />
        </L>
        <nav className="mast__nav" aria-label="Main">
          {loop.map((n) => (
            <L key={n.to} to={n.to} aria-current={here(n.to) ? "page" : undefined}>
              {n.label}
            </L>
          ))}
        </nav>
        <div className="mast__right">
          <L to="/my-clarity" className="mast__mine" aria-label="My Clarity">
            <span>My Clarity</span>
            <b>{s.shortlist.length}</b>
          </L>
          <L to="/discover" className="btn btn--primary btn--sm hide-sm">Discover myself</L>
          <button className="mast__menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div className={`mast__drawer ${open ? "open" : ""}`}>
        {[...loop, { to: "/my-clarity", label: "My Clarity" }, ...quiet].map((n) => (
          <L key={n.to} to={n.to} onClick={() => setOpen(false)}>
            {n.label}
          </L>
        ))}
      </div>
    </header>
  );
}

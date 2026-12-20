"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { L } from "./L";
import { href, asset } from "@/lib/links";

const loop = [
  { to: "/discover", label: "Discover", no: "i" },
  { to: "/careers", label: "Explore", no: "ii" },
  { to: "/try", label: "Try", no: "iii" },
  { to: "/decide", label: "Decide", no: "iv" },
];
const quiet = [
  { to: "/schools", label: "Schools & Colleges" },
  { to: "/mentors", label: "Become a Mentor" },
  { to: "/why", label: "Why ClarityBegins" },
];

export function Masthead() {
  const [open, setOpen] = useState(false);
  const path = usePathname() || "/";
  const here = (to: string) => path.startsWith(to) || path.startsWith(href(to).replace(".html", ""));
  return (
    <header className="mast">
      <div className="wrap mast__row">
        <L to="/" className="mast__logo" aria-label="ClarityBegins home">
          <img src={asset("/brand/logo.png")} alt="" width={44} height={40} />
          <span className="mast__word">ClarityBegins</span>
        </L>
        <nav className="mast__nav" aria-label="Main">
          {loop.map((n) => (
            <L key={n.to} to={n.to} aria-current={here(n.to) ? "page" : undefined}>
              <span className="verb-no">{n.no}.</span>
              {n.label}
            </L>
          ))}
        </nav>
        <div className="mast__right">
          <L to="/my-clarity" className="btn btn--sm hide-sm">My Clarity</L>
          <button className="mast__menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div className={`wrap mast__drawer ${open ? "open" : ""}`}>
        {[...loop, { to: "/my-clarity", label: "My Clarity", no: "" }, ...quiet.map((q) => ({ ...q, no: "" }))].map((n) => (
          <L key={n.to} to={n.to} onClick={() => setOpen(false)}>
            {n.label}
          </L>
        ))}
      </div>
    </header>
  );
}

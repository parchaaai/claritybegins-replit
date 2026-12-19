import Link from "next/link";
import { nav, routes } from "../site";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div>
          <p className="footer__brand">ClarityBegins</p>
          <p className="footer__tag">The map before the commitment.</p>
        </div>
        <nav aria-label="Footer" className="footer__links">
          <Link href={routes.home}>Home</Link>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="container footer__legal">© {new Date().getFullYear()} ClarityBegins LLP</div>
    </footer>
  );
}

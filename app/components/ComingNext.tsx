import Link from "next/link";
import { routes, PRIMARY_CTA } from "../site";

// Placeholder for pages that will be redesigned in later PRs, so links from Home never 404.
export function ComingNext({ title, line }: { title: string; line: string }) {
  return (
    <section className="section coming">
      <div className="container coming__box">
        <p className="eyebrow">Being redesigned next</p>
        <h1 className="h1">{title}</h1>
        <p className="lead">{line}</p>
        <div className="cta-row">
          <Link href={routes.home} className="btn btn--ghost">Back to home</Link>
          <Link href={routes.test} className="btn btn--primary">{PRIMARY_CTA}</Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { href, isPreview } from "@/lib/links";

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string; q?: Record<string, string> };

/** Internal link that works in the app and in the static preview. */
export function L({ to, q, children, ...rest }: Props) {
  const h = href(to, q);
  if (isPreview) return <a href={h} {...rest}>{children}</a>;
  return <Link href={h} {...rest}>{children}</Link>;
}

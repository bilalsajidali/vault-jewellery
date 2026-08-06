import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo({ href = "/" }: { href?: string | null }) {
  const inner = (
    <span className="logo">
      {site.name}
      <span className="logo-sub">{site.subline}</span>
    </span>
  );

  if (!href) return inner;

  return (
    <Link href={href} aria-label={`${site.name} — home`}>
      {inner}
    </Link>
  );
}

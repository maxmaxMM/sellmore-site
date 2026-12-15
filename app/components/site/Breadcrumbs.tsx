import Link from "next/link";
import JsonLd from "./JsonLd";
import { SITE_URL } from "../../lib/brand";

export default function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        {all.map((c, i) => (
          <span key={c.href} style={{ margin: 0 }}>
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < all.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page" style={{ margin: 0 }}>{c.name}</span>}
          </span>
        ))}
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE_URL + (c.href === "/" ? "/" : c.href) })) }} />
    </>
  );
}

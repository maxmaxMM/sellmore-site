import Image from "next/image";
import Link from "next/link";
import { NAV } from "../../lib/brand";

export default function Header() {
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link href="/" className="hdr-logo" aria-label="Sell More Studio home">
          <Image src="/media/logo-light-bg.png" alt="Sell More Studio" width={120} height={92} priority style={{ height: 46, width: "auto" }} />
        </Link>
        <nav className="hdr-nav" aria-label="Main">
          {NAV.filter((n) => n.href !== "/free-seo-audit").map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>
        <div className="hdr-cta">
          <a className="btn btn-ghost" href="tel:+61421435858">Call 0421 435 858</a>
          <Link className="btn btn-primary" href="/free-seo-audit">Free SEO Audit</Link>
          <details className="mnav">
            <summary aria-label="Open menu">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </summary>
            <div className="mnav-panel">
              <Link href="/">Home</Link>
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>{n.label}</Link>
              ))}
              <Link className="btn btn-primary" href="/free-seo-audit">Get Your Free Local SEO Audit</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

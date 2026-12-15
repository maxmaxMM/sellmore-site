import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap wrap-narrow stack-lg center">
        <p className="eyebrow">404</p>
        <h1>We couldn&apos;t find that page</h1>
        <p className="lead">It may have moved during our site update.</p>
        <div className="btn-row"><Link className="btn btn-primary" href="/">Go to the homepage</Link><Link className="btn btn-ghost" href="/free-seo-audit">Free Local SEO audit</Link></div>
      </div>
    </section>
  );
}

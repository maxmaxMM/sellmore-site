import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "../components/site/Breadcrumbs";
import LeadForm from "../components/site/LeadForm";
import Faq, { type QA } from "../components/site/Faq";
import JsonLd from "../components/site/JsonLd";
import { SITE_URL, whatsappLink } from "../lib/brand";

export const metadata: Metadata = {
  title: { absolute: "Free Local SEO Audit & Google Maps Ranking Check" },
  description:
    "Free SEO audit for local businesses: Google Business Profile review, Google Maps ranking check around your location and top competitors. Emailed to you.",
  alternates: { canonical: "/free-seo-audit" },
  openGraph: { title: "Free Local SEO Audit & Google Maps Ranking Check", description: "Free SEO audit for local businesses: Google Business Profile review, Google Maps ranking check around your location and top competitors. Emailed to you.", url: `${SITE_URL}/free-seo-audit`, images: [{ url: "/media/heatmap-sample-anon.jpg", width: 900, height: 900 }] },
  twitter: { card: "summary_large_image", title: "Free Local SEO Audit & Google Maps Ranking Check", description: "Free SEO audit for local businesses: Google Business Profile review, Google Maps ranking check around your location and top competitors. Emailed to you." },
};

const faqs: QA[] = [
  { q: "Is the audit really free?", a: ["Yes. There's no cost and no obligation. We'll show you what we find and, if it makes sense, how our Local SEO service (A$299/month) could help."] },
  { q: "How long does it take?", a: ["We usually email your report within one business day."] },
  { q: "What do I need to provide?", a: ["Your business name, address or suburb, and contact details. A Google Maps link and the main service you want to be found for help us check the right listing and search, but they're optional."] },
  { q: "What's in the report?", a: ["A review of your Google Business Profile, a ranking check from multiple points around your location for your main search, the competitors ranking above you, and a short list of the first things to fix."] },
];

export default function FreeAuditPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Free Local SEO Audit", serviceType: "Local SEO audit", provider: { "@id": `${SITE_URL}/#org` }, areaServed: { "@type": "Country", name: "Australia" }, offers: { "@type": "Offer", price: "0", priceCurrency: "AUD" }, url: `${SITE_URL}/free-seo-audit` }} />
      <section className="hero">
        <div className="wrap hero-grid" style={{ alignItems: "start" }}>
          <div className="stack-lg">
            <div className="stack">
              <Breadcrumbs items={[{ name: "Free SEO Audit", href: "/free-seo-audit" }]} />
              <p className="eyebrow">Free · No obligation · Emailed to you</p>
              <h1>Get Your Free Local SEO Audit</h1>
              <p className="lead">This free SEO audit is built for local businesses. Find out how visible your business is on Google Maps, what your Google Business Profile is missing, and which competitors are getting the customers searching near you.</p>
            </div>
            <ul className="hero-points">
              <li><span className="tick">✓</span>Google Business Profile check: categories, services, photos, reviews, posts</li>
              <li><span className="tick">✓</span>Google Maps ranking check from multiple points around your location</li>
              <li><span className="tick">✓</span>Your top local competitors and what they do differently</li>
              <li><span className="tick">✓</span>The first three things to fix, in plain English</li>
            </ul>
            <div className="heat-img only-desktop" style={{ maxWidth: 420 }}>
              <Image src="/media/heatmap-sample-anon.jpg" alt="Example geo-grid ranking heatmap from a Local SEO audit" width={900} height={900} sizes="420px" />
              <span className="badge badge-sample">Sample data · example report</span>
            </div>
            <p className="tiny muted only-desktop">Example from a real report, anonymised and blurred. Your report shows your own business.</p>
          </div>
          <div className="form-card" id="audit-form">
            <div className="stack" style={{ marginBottom: 20 }}>
              <h2 style={{ fontSize: "1.5rem" }}>Request your audit</h2>
              <p className="small muted">Takes about a minute. Prefer chat? <a className="text-link" href={whatsappLink("Hi Sell More Studio, I'd like a free Local SEO audit.")} rel="noopener">WhatsApp us</a>.</p>
            </div>
            <LeadForm kind="audit" />
          </div>
        </div>
      </section>
      <section className="section bg-paper border-y">
        <div className="wrap wrap-narrow stack-lg">
          <div className="center stack"><p className="eyebrow">FAQ</p><h2>About the free audit</h2></div>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}

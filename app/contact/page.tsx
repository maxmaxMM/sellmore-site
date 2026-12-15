import type { Metadata } from "next";
import Breadcrumbs from "../components/site/Breadcrumbs";
import LeadForm from "../components/site/LeadForm";
import { BOOK_CALL_URL, DEMO_DISPLAY, DEMO_TEL, EMAIL, SITE_URL, WHATSAPP_DISPLAY, whatsappLink } from "../lib/brand";
import JsonLd from "../components/site/JsonLd";

export const metadata: Metadata = {
  title: { absolute: "Contact Sell More Studio | Brisbane" },
  description: "Contact Sell More Studio in Brisbane about Local SEO, social media automation or an AI receptionist. WhatsApp, email, or book a free 15-minute call.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Sell More Studio | Brisbane", description: "Contact Sell More Studio in Brisbane about Local SEO, social media automation or an AI receptionist. WhatsApp, email, or book a free 15-minute call.", url: "/contact", images: [{ url: "/media/local-seo-16x9.jpg", width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", title: "Contact Sell More Studio | Brisbane", description: "Contact Sell More Studio in Brisbane about Local SEO, social media automation or an AI receptionist. WhatsApp, email, or book a free 15-minute call." },
};

export default function ContactPage() {
  return (
    <section className="hero">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE_URL}/contact`, about: { "@id": `${SITE_URL}/#org` } }} />
      <div className="wrap hero-grid" style={{ alignItems: "start" }}>
        <div className="stack-lg">
          <div className="stack">
            <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
            <p className="eyebrow">Contact</p>
            <h1>Let&apos;s talk about getting you more customers</h1>
            <p className="lead">Send the form and we&apos;ll reply within one business day, or reach us directly.</p>
          </div>
          <h2 style={{ fontSize: "1.3rem" }}>Other ways to reach us</h2>
          <div className="grid-2">
            <a className="card" href={whatsappLink()} rel="noopener" style={{ textDecoration: "none" }}><h3>WhatsApp</h3><p className="muted small">{WHATSAPP_DISPLAY}</p></a>
            <a className="card" href={BOOK_CALL_URL} rel="noopener" style={{ textDecoration: "none" }}><h3>Book a call</h3><p className="muted small">Free 15-minute call with Max</p></a>
            <a className="card" href={`mailto:${EMAIL}`} style={{ textDecoration: "none" }}><h3>Email</h3><p className="muted small" style={{ wordBreak: "break-all" }}>{EMAIL}</p></a>
            <a className="card" href={DEMO_TEL} style={{ textDecoration: "none" }}><h3>AI receptionist demo</h3><p className="muted small">Call Sophie on {DEMO_DISPLAY}</p></a>
          </div>
          <p className="small muted">Sell More Studio is based in Brisbane, Queensland, and works with local businesses across Australia.</p>
        </div>
        <div className="form-card"><LeadForm kind="contact" /></div>
      </div>
    </section>
  );
}

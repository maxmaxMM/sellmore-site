import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/site/Breadcrumbs";
import CtaBand from "../components/site/CtaBand";
import JsonLd from "../components/site/JsonLd";
import { SITE_URL } from "../lib/brand";

export const metadata: Metadata = {
  title: { absolute: "About Sell More Studio | Brisbane Local SEO Agency" },
  description: "Sell More Studio is a Brisbane agency helping Australian local businesses get found on Google, post consistently and answer every enquiry with AI automation.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Sell More Studio | Brisbane Local SEO Agency", description: "Sell More Studio is a Brisbane agency helping Australian local businesses get found on Google, post consistently and answer every enquiry with AI automation.", url: "/about", images: [{ url: "/media/local-seo-16x9.jpg", width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", title: "About Sell More Studio | Brisbane Local SEO Agency", description: "Sell More Studio is a Brisbane agency helping Australian local businesses get found on Google, post consistently and answer every enquiry with AI automation." },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", url: `${SITE_URL}/about`, about: { "@id": `${SITE_URL}/#org` } }} />
      <section className="hero">
        <div className="wrap wrap-narrow stack-lg">
          <div className="stack">
            <Breadcrumbs items={[{ name: "About Us", href: "/about" }]} />
            <p className="eyebrow">About Sell More Studio</p>
            <h1>We help local businesses get found and win more customers</h1>
            <p className="lead">Sell More Studio is a Brisbane-based Local SEO and AI business automation agency. We work with local businesses across Australia, especially owner-run businesses that are too busy serving customers to keep up with marketing.</p>
          </div>
        </div>
      </section>
      <section className="section-sm">
        <div className="wrap wrap-narrow stack-lg">
          <div className="stack">
            <h2>What we believe</h2>
            <p>Most local businesses don&apos;t need more technology. They need more customers. So we measure our work by what an owner actually notices: being found on Google Maps, enquiries answered, appointments booked, regulars coming back.</p>
            <p>We use AI and automation to do the repetitive work (posts, review replies, follow-ups, call answering) so it happens every week, not just when someone has time.</p>
          </div>
          <div className="stack">
            <h2>How we work</h2>
            <div className="grid-2">
              <div className="card"><h3>Honest data</h3><p className="muted small">We show real ranking heatmaps and never promise a #1 position. Nobody can honestly guarantee one.</p></div>
              <div className="card"><h3>Clear prices</h3><p className="muted small">Local SEO is A$299/month and websites start from a one-time A$499 setup. Other plans are quoted upfront, in Australian dollars.</p></div>
              <div className="card"><h3>Your data stays private</h3><p className="muted small">Client results we share are anonymised unless the client has agreed otherwise.</p></div>
              <div className="card"><h3>English and Mandarin</h3><p className="muted small">We work in English and Mandarin Chinese with business owners across Brisbane and Australia.</p></div>
            </div>
          </div>
          <div className="stack">
            <h2>Our services</h2>
            <ul style={{ paddingLeft: 20, display: "grid", gap: 8 }}>
              <li><Link className="text-link" href="/local-seo">Local SEO Automation</Link>: Google Maps SEO and Google Business Profile management, A$299/month.</li>
              <li><Link className="text-link" href="/social-media-automation">Social Media Automation</Link>: content and publishing across five platforms, A$300–600/month.</li>
              <li><Link className="text-link" href="/ai-receptionist-brisbane">AI Receptionist &amp; Business Automation</Link>: 24/7 call answering, booking and follow-ups, from A$200/month.</li>
              <li><Link className="text-link" href="/website-booking-system">Website &amp; Smart Booking System</Link>: a professional website with online booking built in, one-time setup from A$499.</li>
            </ul>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

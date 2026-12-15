import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/site/Breadcrumbs";
import FeatureGrid from "../components/site/FeatureGrid";
import HeatmapShowcase from "../components/site/HeatmapShowcase";
import VideoPlayer from "../components/site/VideoPlayer";
import Faq, { type QA } from "../components/site/Faq";
import CtaBand from "../components/site/CtaBand";
import JsonLd from "../components/site/JsonLd";
import { LOCAL_SEO, SITE_URL } from "../lib/brand";

export const metadata: Metadata = {
  title: { absolute: "Local SEO Services Brisbane & Google Maps SEO | A$299/mo" },
  description:
    "Local SEO services for Brisbane and Australian businesses: Google Maps SEO, Google Business Profile management, heatmap reports and review replies. A$299/month.",
  alternates: { canonical: "/local-seo" },
  openGraph: { title: "Local SEO Services Brisbane & Google Maps SEO | A$299/mo", description: "Local SEO services for Brisbane and Australian businesses: Google Maps SEO, Google Business Profile management, heatmap reports and review replies. A$299/month.", url: `${SITE_URL}/local-seo`, images: [{ url: "/media/local-seo-16x9.jpg", width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", title: "Local SEO Services Brisbane & Google Maps SEO | A$299/mo", description: "Local SEO services for Brisbane and Australian businesses: Google Maps SEO, Google Business Profile management, heatmap reports and review replies. A$299/month." },
};

const faqs: QA[] = [
  { q: "What is Local SEO?", a: ["Local SEO is the work that helps a business appear when people nearby search for what it offers, especially in the Google Maps results (the 'map pack') and on Google Search. For most local businesses, the Google Business Profile is the most important part."] },
  { q: "What's included for A$299 a month?", a: ["Google Maps SEO, Google Business Profile optimisation and management, local keyword and service optimisation, geo-grid heatmap ranking reports, competitor analysis, directory and citation management, Google review management, AI-powered automated Google review responses, review generation support, automated Google Business posts, AI image and photo optimisation, AI promotional videos, social media content automation, and ongoing performance monitoring."] },
  { q: "How do I optimise my Google Business Profile?", a: ["Choose the most accurate primary category and add relevant secondary ones; list every service with a clear description; keep hours, phone and address identical to your website and directories; add a booking or website link; upload real photos regularly; post updates or offers often; ask happy customers for reviews and reply to every review. Our Local SEO service does all of this for you each month."] },
  { q: "What is Google My Business management?", a: ["Google My Business is the old name for Google Business Profile. Managing it means keeping the profile complete and accurate, posting updates, adding photos, and responding to reviews and questions, every month rather than once."] },
  { q: "Do you do SEO for tradies?", a: ["Yes. Plumbers, electricians, builders, cleaners and other tradies are a strong fit for Local SEO because customers search for them on Google Maps when they need someone nearby. Service-area businesses without a shopfront can still rank, and the heatmap shows which suburbs you cover."] },
  { q: "How does Google decide local rankings?", a: ["Google says local results are based mainly on relevance (how well your profile matches the search), distance (how far you are from the searcher or the searched location) and prominence (how well known your business is, including reviews and information across the web). We work on relevance and prominence; distance is fixed, which is why heatmap reports matter."] },
  { q: "What is a geo-grid heatmap report?", a: ["Instead of checking your ranking from one spot, a heatmap checks it from a grid of points around your business, for example 13 × 13 = 169 points. Each dot shows where you rank from that point, so you can see the neighbourhoods where you're visible and where competitors win."] },
  { q: "Do you guarantee first place on Google Maps?", a: ["No, and be wary of anyone who does. Rankings are decided by Google. We do the work that improves your chances and measure the results honestly."] },
  { q: "I don't have a Google Business Profile yet. Can you help?", a: ["Yes. We can help you create or claim your profile and get it verified, then optimise it. Verification steps are controlled by Google and sometimes take extra time."] },
  { q: "Do I need a new website?", a: ["Not to start. Local SEO focuses on your Google Business Profile and your presence across the web. If your website is holding you back, we'll tell you in your audit."] },
];

export default function LocalSeoPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Local SEO Automation",
          serviceType: "Local SEO and Google Maps SEO",
          description: LOCAL_SEO.summary,
          provider: { "@id": `${SITE_URL}/#org` },
          areaServed: [{ "@type": "City", name: "Brisbane" }, { "@type": "State", name: "Queensland" }, { "@type": "Country", name: "Australia" }],
          url: `${SITE_URL}/local-seo`,
          offers: { "@type": "Offer", price: "299", priceCurrency: "AUD", priceSpecification: { "@type": "UnitPriceSpecification", price: "299", priceCurrency: "AUD", unitText: "MONTH" } },
          hasOfferCatalog: { "@type": "OfferCatalog", name: "Included in Local SEO Automation", itemListElement: LOCAL_SEO.features.map((f) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: f.title, description: f.body } })) },
        }}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="stack-lg">
            <div className="stack">
              <Breadcrumbs items={[{ name: "Local SEO", href: "/local-seo" }]} />
              <p className="eyebrow">Local SEO Automation · Brisbane &amp; Australia-wide</p>
              <h1>Local SEO services that get Brisbane and Australian businesses found on Google Maps</h1>
              <p className="lead">{LOCAL_SEO.summary}</p>
            </div>
            <div className="price-chip"><strong>A$299</strong> per month · everything below included</div>
            <div className="btn-row">
              <Link className="btn btn-primary btn-lg" href="/free-seo-audit">Get Your Free Local SEO Audit</Link>
              <Link className="btn btn-ghost btn-lg" href="/contact?interest=local-seo">Ask a question</Link>
            </div>
          </div>
          <div>
            <div className="only-desktop"><VideoPlayer src="/media/local-seo-16x9.mp4" poster="/media/local-seo-16x9.jpg" title="Local SEO by Sell More Studio" ratio="16x9" duration="1:15" priority /></div>
            <div className="only-mobile" style={{ maxWidth: 320, margin: "0 auto" }}><VideoPlayer src="/media/local-seo-9x16.mp4" poster="/media/local-seo-9x16.jpg" title="Local SEO by Sell More Studio" ratio="9x16" duration="1:15" /></div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap wrap-narrow stack">
          <h2 style={{ fontSize: "1.6rem" }}>What is Local SEO?</h2>
          <p><b>Local SEO is the ongoing work that helps a business appear when nearby customers search on Google and Google Maps.</b> Most of it happens on your Google Business Profile: the right categories and services, accurate details, fresh photos and posts, and a steady flow of reviews with replies.</p>
          <p>If you&apos;re comparing SEO Brisbane agencies, local SEO is usually the fastest-paying part of SEO for a business that serves its own area: the Google Maps results sit above the regular results for searches like &ldquo;plumber near me&rdquo; or &ldquo;massage Brisbane&rdquo;.</p>
          <p className="muted">Google says local results are based mainly on three things: <b>relevance</b> (how well your profile matches the search), <b>distance</b> (how far you are from the searcher) and <b>prominence</b> (how well known your business is, including reviews and information across the web). Source: <a className="text-link" href="https://support.google.com/business/answer/7091" rel="noopener">Google Business Profile Help, &ldquo;How Google determines local ranking&rdquo;</a>.</p>
        </div>
      </section>

      <section className="section bg-paper border-y">
        <div className="wrap stack-lg">
          <div className="stack">
            <p className="eyebrow">What you get</p>
            <h2>14 things we handle every month, for one price</h2>
            <p className="lead">Better local visibility, more enquiries, a Google profile that stays up to date, and far less marketing admin for you.</p>
          </div>
          <FeatureGrid items={LOCAL_SEO.features} />
        </div>
      </section>

      <section className="section">
        <div className="wrap"><HeatmapShowcase /></div>
      </section>

      <section className="section bg-paper border-y">
        <div className="wrap stack-lg">
          <div className="stack">
            <p className="eyebrow">Why it matters</p>
            <h2>What changes for your business</h2>
          </div>
          <div className="grid-4">
            {[
              ["More local visibility", "Show up for more of the searches people make near you, on Maps and in Search."],
              ["More enquiries", "A complete, active profile with good reviews gets more calls, bookings and direction requests."],
              ["Always up to date", "Hours, services, photos and posts kept current, so customers trust what they see."],
              ["Less admin for you", "Posts, review replies, photos and reports handled each month without you logging in."],
            ].map(([t, d]) => (
              <div className="card" key={t}><h3 style={{ fontSize: "1.08rem" }}>{t}</h3><p className="muted small">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack-lg">
          <div className="stack">
            <p className="eyebrow">Who it&apos;s for</p>
            <h2>Small business SEO for businesses that depend on local customers</h2>
            <p className="lead">Massage and beauty clinics, nail salons, hair and barber shops, clinics and allied health, tradies, mobile and home services, and other appointment-based or service-area businesses across Brisbane, Queensland and Australia.</p>
          </div>
          <ol className="steps">
            <li><h3>Free audit</h3><p>Your profile, Maps visibility and competitors checked.</p></li>
            <li><h3>Optimise</h3><p>Profile, services, keywords, photos and citations fixed.</p></li>
            <li><h3>Stay active</h3><p>Posts, review replies, photos and videos every month.</p></li>
            <li><h3>Measure</h3><p>Heatmap and performance reports show what changed.</p></li>
          </ol>
        </div>
      </section>

      <section className="section bg-paper border-y">
        <div className="wrap wrap-narrow stack-lg">
          <div className="center stack"><p className="eyebrow">Local SEO FAQ</p><h2>Local SEO questions, answered</h2></div>
          <Faq items={faqs} />
          <p className="center small muted">Also see <Link className="text-link" href="/social-media-automation">Social Media Automation</Link> and <Link className="text-link" href="/ai-receptionist-brisbane">AI Receptionist</Link>.</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

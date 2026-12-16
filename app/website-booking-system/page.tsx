import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/site/Breadcrumbs";
import FeatureGrid from "../components/site/FeatureGrid";
import Faq, { type QA } from "../components/site/Faq";
import CtaBand from "../components/site/CtaBand";
import JsonLd from "../components/site/JsonLd";
import { SITE_URL, WEBSITE } from "../lib/brand";

const title = "Website & Online Booking System | From A$499 Setup";
const description =
  "A professional website with online booking built in, for Brisbane and Australian small businesses. One-time setup from A$499; monthly fees depend on add-ons.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/website-booking-system" },
  openGraph: { title, description, url: `${SITE_URL}/website-booking-system`, images: [{ url: "/media/local-seo-16x9.jpg", width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", title, description },
};

const faqs: QA[] = [
  { q: "How much does a website with online booking cost?", a: ["The Website & Smart Booking System starts from a one-time setup fee of A$499. Ongoing monthly fees depend on the services, integrations and automation features you choose, such as hosting and maintenance, AI phone answering, a chatbot, reminders or follow-ups. We quote these before you start."] },
  { q: "Is A$499 a monthly fee?", a: ["No. A$499 is a one-time setup fee for the base website and booking system. Monthly costs are quoted separately based on what you choose."] },
  { q: "What is a smart booking system?", a: ["An online booking system lets customers pick a service and a time and book on their phone, 24/7, without calling. A smart booking system also sends confirmations and reminders automatically and can connect to your CRM, AI receptionist and follow-up messages."] },
  { q: "Will my new website be set up for Google?", a: ["Yes. Every site includes basic SEO and AEO setup: page titles and descriptions, a clear heading structure, structured data, an XML sitemap and Google Search Console, plus plain-language answers to common customer questions so Google and AI search tools can understand your business. For ongoing Google Maps visibility, see our Local SEO service."] },
  { q: "Can I add AI phone answering or a chatbot later?", a: ["Yes. The system is built to grow: you can add a 24/7 AI receptionist, a website chatbot, CRM, appointment reminders, customer follow-ups, review requests and other automation whenever you're ready."] },
  { q: "Who is it for?", a: ["Massage and beauty clinics, nail salons, hair and barber shops, clinics and allied health, tradies, mobile services and other local businesses that want more bookings without more admin."] },
];

export default function WebsitePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: WEBSITE.name,
          serviceType: "Website design with online booking system",
          description: WEBSITE.summary,
          slogan: WEBSITE.tagline,
          provider: { "@id": `${SITE_URL}/#org` },
          areaServed: [{ "@type": "City", name: "Brisbane" }, { "@type": "Country", name: "Australia" }],
          url: `${SITE_URL}/website-booking-system`,
          offers: { "@type": "Offer", priceCurrency: "AUD", price: "499", description: WEBSITE.priceNote, priceSpecification: { "@type": "PriceSpecification", minPrice: "499", priceCurrency: "AUD", description: "One-time setup fee" } },
          hasOfferCatalog: { "@type": "OfferCatalog", name: "Included and optional", itemListElement: WEBSITE.features.map((f) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: f.title, description: f.body } })) },
        }}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="stack-lg">
            <div className="stack">
              <Breadcrumbs items={[{ name: "Website & Smart Booking System", href: "/website-booking-system" }]} />
              <p className="eyebrow">Website &amp; Smart Booking System</p>
              <h1>{WEBSITE.tagline}</h1>
              <p className="lead">{WEBSITE.summary} Built for Brisbane and Australian small businesses.</p>
            </div>
            <div className="price-chip"><strong>From A$499</strong> one-time setup</div>
            <p className="small muted" style={{ maxWidth: 560 }}>{WEBSITE.priceNote}</p>
            <div className="btn-row">
              <Link className="btn btn-primary btn-lg" href="/contact?interest=website">Get a website quote</Link>
              <Link className="btn btn-ghost btn-lg" href="/free-seo-audit">Free Local SEO audit</Link>
            </div>
          </div>
          <div className="card stack">
            <p className="eyebrow">What you get from day one</p>
            <ul className="hero-points">
              <li><span className="tick">✓</span>A professional website that works beautifully on phones</li>
              <li><span className="tick">✓</span>Online booking, 24/7, with automatic confirmations</li>
              <li><span className="tick">✓</span>Basic SEO &amp; AEO so Google and AI search understand you</li>
              <li><span className="tick">✓</span>Every enquiry captured in one CRM</li>
              <li><span className="tick">✓</span>Room to add AI calls, chat, reminders and follow-ups</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap wrap-narrow stack">
          <h2 style={{ fontSize: "1.6rem" }}>What is a website with a smart booking system?</h2>
          <p><b>It&apos;s a business website where customers can choose a service and book a time themselves, on any device, at any hour, with confirmations and reminders sent automatically.</b> Instead of a brochure that only lists your phone number, the website becomes part of how your business takes bookings and follows up with customers.</p>
        </div>
      </section>

      <section className="section bg-paper border-y">
        <div className="wrap stack-lg">
          <div className="stack">
            <p className="eyebrow">What&apos;s included and what you can add</p>
            <h2>A website that takes bookings, not just visits</h2>
            <p className="lead">Start with the essentials, then switch on more automation as your business grows.</p>
          </div>
          <FeatureGrid items={WEBSITE.features} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Real result, anonymised</p>
            <h2>22 online bookings in two weeks</h2>
            <p className="lead">In its first two weeks with an online booking page, a local massage shop received 22 online bookings (21 confirmed).</p>
          </div>
          <div className="card stack">
            <h3>How pricing works</h3>
            <p><b>One-time setup from A$499</b> for the website and booking system.</p>
            <p className="muted">Ongoing monthly fees depend on the services, integrations and automation features you choose. We confirm everything in writing before you start.</p>
            <Link className="btn btn-primary" href="/contact?interest=website">Ask for a quote</Link>
          </div>
        </div>
      </section>

      <section className="section bg-paper border-y">
        <div className="wrap stack-lg">
          <div className="center stack"><p className="eyebrow">How it works</p><h2>Live in four steps</h2></div>
          <ol className="steps">
            <li><h3>Your details</h3><p>Services, prices, hours, photos and how you like to take bookings.</p></li>
            <li><h3>Design &amp; build</h3><p>We build the website and booking system and connect your forms to the CRM.</p></li>
            <li><h3>Check &amp; launch</h3><p>You review it, we test bookings end to end, then it goes live.</p></li>
            <li><h3>Grow</h3><p>Add Local SEO, AI phone answering, chat or follow-ups when you&apos;re ready.</p></li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap wrap-narrow stack-lg">
          <div className="center stack"><p className="eyebrow">FAQ</p><h2>Website &amp; booking system questions</h2></div>
          <Faq items={faqs} />
          <p className="center small muted">Also see <Link className="text-link" href="/local-seo">Local SEO</Link> and <Link className="text-link" href="/ai-receptionist-brisbane">AI Receptionist</Link>.</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

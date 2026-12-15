import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/site/Breadcrumbs";
import FeatureGrid from "../components/site/FeatureGrid";
import VideoPlayer from "../components/site/VideoPlayer";
import Faq, { type QA } from "../components/site/Faq";
import CtaBand from "../components/site/CtaBand";
import JsonLd from "../components/site/JsonLd";
import { DEMO_DISPLAY, DEMO_TEL, RECEPTIONIST, SITE_URL } from "../lib/brand";

export const metadata: Metadata = {
  title: { absolute: "AI Receptionist Australia | 24/7 AI Phone Answering, A$200/mo" },
  description:
    "AI receptionist for Australian businesses: 24/7 AI phone answering that books appointments, texts back missed calls and follows up. From A$200/month. Live demo.",
  alternates: { canonical: "/ai-receptionist-brisbane" },
  openGraph: { title: "AI Receptionist Australia | 24/7 AI Phone Answering, A$200/mo", description: "AI receptionist for Australian businesses: 24/7 AI phone answering that books appointments, texts back missed calls and follows up. From A$200/month. Live demo.", url: `${SITE_URL}/ai-receptionist-brisbane`, images: [{ url: "/media/ai-receptionist-9x16.jpg", width: 720, height: 1280 }] },
  twitter: { card: "summary_large_image", title: "AI Receptionist Australia | 24/7 AI Phone Answering, A$200/mo", description: "AI receptionist for Australian businesses: 24/7 AI phone answering that books appointments, texts back missed calls and follows up. From A$200/month. Live demo." },
};

const faqs: QA[] = [
  { q: "What is an AI receptionist?", a: ["An AI receptionist is a voice assistant that answers your business phone, talks to callers in natural language, answers common questions from information you've approved, takes their details, and books an appointment or sends a booking link. It works 24/7, including when you're with a customer or closed."] },
  { q: "How much does the AI receptionist cost?", a: ["From A$200 per month. Setup, call usage and advanced integrations (for example, connecting to a booking system you already use) are quoted separately, based on your call volume and set-up, before you start."] },
  { q: "Can it book into my calendar?", a: ["Yes. It can book straight into the calendar we set up for you, respecting your hours and staff availability, or text the caller your booking link while they're still on the phone. A Brisbane massage clinic now takes real phone bookings through its AI receptionist; before it offers a time, it checks which therapists are rostered and free."] },
  { q: "What happens if a caller wants a real person?", a: ["You decide. It can take a message and send your team a callback alert with the caller's details, so you can ring back."] },
  { q: "Which languages does it speak?", a: ["English and Mandarin."] },
  { q: "Can I hear it before I commit?", a: ["Yes. Call Sophie, our own AI receptionist, on 0485 023 626 and ask her anything a customer would."] },
  { q: "What is missed call text back?", a: ["If a call isn't answered, the caller automatically gets a text so the enquiry isn't lost to the next business. It depends on your phone number and SMS setup, which we check with you."] },
];

export default function ReceptionistPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "AI Receptionist & Business Automation",
          serviceType: "AI phone answering service",
          description: RECEPTIONIST.summary,
          provider: { "@id": `${SITE_URL}/#org` },
          areaServed: [{ "@type": "City", name: "Brisbane" }, { "@type": "Country", name: "Australia" }],
          url: `${SITE_URL}/ai-receptionist-brisbane`,
          offers: { "@type": "Offer", priceCurrency: "AUD", priceSpecification: { "@type": "UnitPriceSpecification", minPrice: "200", priceCurrency: "AUD", unitText: "MONTH" } },
          availableChannel: { "@type": "ServiceChannel", servicePhone: { "@type": "ContactPoint", telephone: "+61485023626", contactType: "AI receptionist live demo" } },
        }}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="stack-lg">
            <div className="stack">
              <Breadcrumbs items={[{ name: "AI Receptionist", href: "/ai-receptionist-brisbane" }]} />
              <p className="eyebrow">AI Receptionist &amp; Business Automation</p>
              <h1>AI receptionist for Australian businesses that answers every call, 24/7</h1>
              <p className="lead">{RECEPTIONIST.summary} For Brisbane and Australian local businesses.</p>
            </div>
            <div className="price-chip"><strong>From A$200</strong> per month · setup and usage quoted to your business</div>
            <div className="btn-row">
              <a className="btn btn-primary btn-lg" href={DEMO_TEL} data-track="demo_call_click">Call the live demo: {DEMO_DISPLAY}</a>
              <Link className="btn btn-ghost btn-lg" href="/contact?interest=ai-receptionist">Get a quote</Link>
            </div>
            <p className="small muted">Our own AI receptionist, Sophie, answers that number. Ask her anything a customer would.</p>
          </div>
          <div style={{ maxWidth: 340, margin: "0 auto", width: "100%" }}>
            <VideoPlayer src="/media/ai-receptionist-9x16.mp4" poster="/media/ai-receptionist-9x16.jpg" title="AI receptionist for Australian tradies" ratio="9x16" duration="0:46" priority />
          </div>
        </div>
      </section>

      <section className="section bg-paper border-y">
        <div className="wrap stack-lg">
          <div className="stack">
            <p className="eyebrow">What it does</p>
            <h2>Every enquiry answered, booked and followed up</h2>
            <p className="lead">A missed call is often a missed booking: most people don&apos;t leave a voicemail, they ring the next business. These tools make sure that doesn&apos;t happen.</p>
          </div>
          <FeatureGrid items={RECEPTIONIST.features} />
        </div>
      </section>

      <section className="section">
        <div className="wrap stack-lg">
          <div className="stack">
            <p className="eyebrow">Compare your options</p>
            <h2>AI receptionist vs voicemail vs a human answering service</h2>
            <p className="lead">An AI receptionist is a voice assistant that answers your business phone, handles common questions and books appointments 24/7. Here&apos;s how it compares with the usual alternatives.</p>
          </div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th></th><th>Voicemail</th><th>Human answering service</th><th>Sell More AI receptionist</th></tr></thead>
              <tbody>
                <tr><td><b>Answers after hours</b></td><td>No, records a message</td><td>Depends on plan and hours</td><td>Yes, 24/7</td></tr>
                <tr><td><b>Answers questions about your services</b></td><td>No</td><td>Usually basic scripts</td><td>Yes, from the information you approve</td></tr>
                <tr><td><b>Books into your calendar</b></td><td>No</td><td>Sometimes</td><td>Yes, or texts a booking link</td></tr>
                <tr><td><b>Several calls at once</b></td><td>N/A</td><td>Limited by staff on shift</td><td>Yes</td></tr>
                <tr><td><b>Languages</b></td><td>N/A</td><td>Varies</td><td>English and Mandarin</td></tr>
                <tr><td><b>Price</b></td><td>Free</td><td>Varies by provider and call volume</td><td>From A$200/month</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section bg-paper border-y">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Real example, anonymised</p>
            <h2>Phone bookings straight into the live roster</h2>
            <p className="lead">A Brisbane massage clinic now takes real phone bookings through its AI receptionist. Before it offers a time, it checks which therapists are rostered and free.</p>
            <p className="muted">It books into the calendar, texts a booking link when that suits the caller better, and alerts staff when a caller asks for a person.</p>
          </div>
          <div className="card stack">
            <h3>Made for</h3>
            <div className="platforms">
              {RECEPTIONIST.industries.map((i) => <span className="platform" style={{ paddingLeft: 16 }} key={i}>{i}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-paper border-y">
        <div className="wrap stack-lg">
          <div className="center stack"><p className="eyebrow">How we set it up</p><h2>Live in four steps</h2></div>
          <ol className="steps">
            <li><h3>Your details</h3><p>Services, prices, hours, address, parking, and anything it should never say.</p></li>
            <li><h3>Call flow</h3><p>Which calls it books, which get a booking link, and which go to a person.</p></li>
            <li><h3>Test calls</h3><p>We ring it, then you ring it, until it sounds like your business.</p></li>
            <li><h3>Go live</h3><p>Forward your calls, and we keep improving answers from real call summaries.</p></li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap wrap-narrow stack-lg">
          <div className="center stack"><p className="eyebrow">FAQ</p><h2>AI receptionist questions</h2></div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand title="Answering every call is half the job. Being found is the other half." text="Get a free Local SEO audit and see how many nearby customers can find you on Google Maps." />
    </>
  );
}

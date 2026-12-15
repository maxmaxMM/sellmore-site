import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/site/Breadcrumbs";
import FeatureGrid from "../components/site/FeatureGrid";
import VideoPlayer from "../components/site/VideoPlayer";
import Faq, { type QA } from "../components/site/Faq";
import CtaBand from "../components/site/CtaBand";
import BrandIcon from "../components/site/BrandIcon";
import JsonLd from "../components/site/JsonLd";
import { SITE_URL, SOCIAL } from "../lib/brand";

export const metadata: Metadata = {
  title: { absolute: "Social Media Automation & Management Brisbane | Sell More" },
  description:
    "Social media automation for Australian businesses: AI content, short videos and scheduled posts to Facebook, Instagram, TikTok, YouTube and LinkedIn. A$300–600/mo.",
  alternates: { canonical: "/social-media-automation" },
  openGraph: { title: "Social Media Automation & Management Brisbane | Sell More", description: "Social media automation for Australian businesses: AI content, short videos and scheduled posts to Facebook, Instagram, TikTok, YouTube and LinkedIn. A$300–600/mo.", url: `${SITE_URL}/social-media-automation`, images: [{ url: "/media/grandmas-80th-9x16.jpg", width: 720, height: 1280 }] },
  twitter: { card: "summary_large_image", title: "Social Media Automation & Management Brisbane | Sell More", description: "Social media automation for Australian businesses: AI content, short videos and scheduled posts to Facebook, Instagram, TikTok, YouTube and LinkedIn. A$300–600/mo." },
};

const faqs: QA[] = [
  { q: "How much does social media automation cost?", a: ["A$300 to A$600 per month. Where your plan sits in that range depends on how many platforms you want, how much content you need and how much automation (such as comment and message replies) you want switched on. We confirm the exact price, and any setup fee, before you start."] },
  { q: "Which platforms do you support?", a: ["Facebook, Instagram, TikTok, YouTube and LinkedIn, published from one system."] },
  { q: "Can it reply to comments and messages automatically?", a: ["Yes on platforms that allow it, which currently means Facebook and Instagram. TikTok, YouTube and LinkedIn limit automated replies, so for those we focus on publishing and reporting."] },
  { q: "Do I have to make the content myself?", a: ["No. We create the posts, captions, graphics and short videos. If you have photos or clips from your business, we'll use them; they make content more authentic."] },
  { q: "Will I see the content before it goes out?", a: ["You get a content calendar so you can see what's planned and ask for changes."] },
  { q: "Is AI-generated content labelled?", a: ["Where a platform asks for AI-generated content to be labelled, we label it."] },
];

export default function SocialPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Social Media Automation",
          serviceType: "Social media management and automation",
          description: SOCIAL.summary,
          provider: { "@id": `${SITE_URL}/#org` },
          areaServed: { "@type": "Country", name: "Australia" },
          url: `${SITE_URL}/social-media-automation`,
          offers: { "@type": "Offer", priceCurrency: "AUD", priceSpecification: { "@type": "UnitPriceSpecification", minPrice: "300", maxPrice: "600", priceCurrency: "AUD", unitText: "MONTH" } },
        }}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="stack-lg">
            <div className="stack">
              <Breadcrumbs items={[{ name: "Social Media Automation", href: "/social-media-automation" }]} />
              <p className="eyebrow">Social Media Automation · Australia</p>
              <h1>{SOCIAL.tagline}</h1>
              <p className="lead">{SOCIAL.summary}</p>
            </div>
            <div className="platforms">
              {SOCIAL.platforms.map((p) => (
                <span className="platform" key={p.name}><BrandIcon name={p.name} />{p.name}</span>
              ))}
            </div>
            <div className="price-chip"><strong>A$300–600</strong> per month · quoted to your needs</div>
            <div className="btn-row">
              <Link className="btn btn-primary btn-lg" href="/contact?interest=social-media">Get a quote</Link>
              <Link className="btn btn-ghost btn-lg" href="/free-seo-audit">Free Local SEO audit</Link>
            </div>
          </div>
          <div style={{ maxWidth: 340, margin: "0 auto", width: "100%" }}>
            <VideoPlayer src="/media/grandmas-80th-9x16.mp4" poster="/media/grandmas-80th-9x16.jpg" title="Grandma's 80th: short drama with a twist" ratio="9x16" duration="1:01" priority />
            <p className="center small muted" style={{ marginTop: 12 }}>Example: a 61-second AI-generated story skit. The brand appears only at the end.</p>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap wrap-narrow stack">
          <h2 style={{ fontSize: "1.6rem" }}>What is social media automation?</h2>
          <p><b>Social media automation means planning, creating and publishing your posts across several platforms from one system, on a schedule, instead of posting by hand on each app every day.</b> For a local business it also covers instant replies to common comments and messages, and collecting every enquiry in one inbox so none are missed.</p>
        </div>
      </section>

      <section className="section bg-paper border-y">
        <div className="wrap stack-lg">
          <div className="stack">
            <p className="eyebrow">What&apos;s included</p>
            <h2>Stop posting platform by platform, every day</h2>
            <p className="lead">No more making content yourself, logging into five apps or chasing messages. We run the system; you see the results.</p>
          </div>
          <FeatureGrid items={SOCIAL.features} />
        </div>
      </section>

      <section className="section">
        <div className="wrap stack-lg">
          <div className="center stack">
            <p className="eyebrow">How pricing works</p>
            <h2>One range, priced to what you actually need</h2>
            <p className="lead">Every plan sits between A$300 and A$600 per month. Three things decide where yours lands:</p>
          </div>
          <div className="grid-3">
            <div className="card"><div className="icon">①</div><h3>Number of platforms</h3><p className="muted">From one or two key platforms up to all five.</p></div>
            <div className="card"><div className="icon">②</div><h3>Content volume</h3><p className="muted">How many posts and short videos you want each month.</p></div>
            <div className="card"><div className="icon">③</div><h3>Automation level</h3><p className="muted">Publishing only, or with auto-replies and enquiry management too.</p></div>
          </div>
          <p className="center small muted">We confirm your monthly price and any setup fee in writing before you start.</p>
        </div>
      </section>

      <section className="section bg-paper border-y">
        <div className="wrap stack-lg">
          <div className="center stack">
            <p className="eyebrow">Creative content showcase</p>
            <h2>Not just promo videos: stories people watch to the end</h2>
            <p className="lead">We make traditional promotional videos and entertaining short dramas with a twist, the format that earns shares and comments.</p>
          </div>
          <div className="grid-3">
            <figure className="stack" style={{ margin: 0 }}>
              <VideoPlayer src="/media/grandmas-80th-9x16.mp4" poster="/media/grandmas-80th-9x16.jpg" title="Grandma's 80th" ratio="9x16" duration="1:01" />
              <figcaption className="center"><b>Story skit with a twist</b><br /><span className="small muted">AI-generated, brand at the end</span></figcaption>
            </figure>
            <figure className="stack" style={{ margin: 0 }}>
              <VideoPlayer src="/media/ai-receptionist-9x16.mp4" poster="/media/ai-receptionist-9x16.jpg" title="AI receptionist for tradies" ratio="9x16" duration="0:46" />
              <figcaption className="center"><b>Industry promo</b><br /><span className="small muted">Voiceover, captions, music</span></figcaption>
            </figure>
            <figure className="stack" style={{ margin: 0 }}>
              <VideoPlayer src="/media/local-seo-9x16.mp4" poster="/media/local-seo-9x16.jpg" title="Local SEO explainer" ratio="9x16" duration="1:15" />
              <figcaption className="center"><b>Data explainer</b><br /><span className="small muted">Animated real (anonymised) data</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap wrap-narrow stack-lg">
          <div className="center stack"><p className="eyebrow">FAQ</p><h2>Social media automation questions</h2></div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand title="Want more people to find you, too?" text="Social media builds attention; Local SEO captures people searching right now. Start with a free Local SEO audit." />
    </>
  );
}

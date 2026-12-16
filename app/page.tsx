import type { Metadata } from "next";
import Link from "next/link";
import VideoPlayer from "./components/site/VideoPlayer";
import HeatmapShowcase from "./components/site/HeatmapShowcase";
import Faq, { type QA } from "./components/site/Faq";
import LeadForm from "./components/site/LeadForm";
import BrandIcon from "./components/site/BrandIcon";
import JsonLd from "./components/site/JsonLd";
import { BOOK_CALL_URL, DEMO_DISPLAY, DEMO_TEL, LOCAL_SEO, RECEPTIONIST, SITE_URL, SOCIAL, WEBSITE, whatsappLink } from "./lib/brand";

export const metadata: Metadata = {
  title: { absolute: "Local SEO Brisbane & AI Automation Agency | Sell More Studio" },
  description:
    "SEO Brisbane done locally: Google Maps SEO from A$299/month, social media automation and a 24/7 AI receptionist for Australian businesses. Free SEO audit.",
  alternates: { canonical: "/" },
  openGraph: { title: "Local SEO Brisbane & AI Automation Agency | Sell More Studio", description: "SEO Brisbane done locally: Google Maps SEO from A$299/month, social media automation and a 24/7 AI receptionist for Australian businesses. Free SEO audit.", url: "/", images: [{ url: "/media/local-seo-16x9.jpg", width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", title: "Local SEO Brisbane & AI Automation Agency | Sell More Studio", description: "SEO Brisbane done locally: Google Maps SEO from A$299/month, social media automation and a 24/7 AI receptionist for Australian businesses. Free SEO audit." },
};

const faqs: QA[] = [
  { q: "What does Sell More Studio do?", a: ["Sell More Studio is a Brisbane-based Local SEO and AI business automation agency for Australian businesses. We help local businesses get found on Google and Google Maps (Local SEO, A$299/month), post consistently across Facebook, Instagram, TikTok, YouTube and LinkedIn (Social Media Automation, A$300–600/month), and answer every call and enquiry with an AI receptionist and booking automation (from A$200/month). We also build websites with a smart booking system (one-time setup from A$499)."] },
  { q: "How much does Local SEO cost?", a: ["Our Local SEO Automation service is A$299 per month. It covers Google Business Profile optimisation, Google Maps SEO, geo-grid heatmap ranking reports, competitor analysis, citations, review management with automated AI review responses, Google posts, AI photo and video content, and monthly performance monitoring."] },
  { q: "Can you guarantee a #1 ranking on Google Maps?", a: ["No. Google decides rankings, and nobody can honestly guarantee a position. What we do is the work that Google's own guidance says matters for local results (relevance, distance and prominence): a complete and active Business Profile, consistent business details across the web, steady reviews and regular updates. We then measure your rankings with heatmap reports so you can see what changes."] },
  { q: "How long does Local SEO take to work?", a: ["It depends on your category, your competitors and where your profile starts. Profile fixes can be live within days; ranking changes usually build over several months of consistent work. Your heatmap reports show the trend so you're never guessing."] },
  { q: "What is a free Local SEO audit?", a: ["You tell us your business, address and the service you want to be found for. We check your Google Business Profile, where you appear on Google Maps around your location, and how you compare with the businesses ranking above you, then email you the findings with the first things to fix. It's free and there's no obligation."] },
  { q: "Do you only work with Brisbane businesses?", a: ["We're based in Brisbane and work with many Queensland businesses, but our Local SEO, social media and AI receptionist services are delivered online, so we work with local businesses across Australia."] },
  { q: "Which businesses are a good fit?", a: ["Businesses that rely on local customers: massage and beauty clinics, nail salons, hair and barber shops, allied health and clinics, tradies, mobile and home services, and other appointment-based or service-area businesses."] },
  { q: "Are there lock-in contracts or setup fees?", a: ["Local SEO is a monthly service at A$299/month. Social media and AI receptionist pricing depends on the platforms, content volume and integrations you need, and any setup fee is quoted upfront before you start. Ask us for the terms that apply to your plan."] },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: "Local SEO by Sell More Studio: get found on Google Maps",
          description: "How Sell More Studio's Local SEO service helps Australian businesses show up on Google Maps, with a geo-grid ranking heatmap example.",
          thumbnailUrl: [`${SITE_URL}/media/local-seo-16x9.jpg`],
          uploadDate: "2026-12-14",
          duration: "PT1M15S",
          contentUrl: `${SITE_URL}/media/local-seo-16x9.mp4`,
          publisher: { "@id": `${SITE_URL}/#org` },
        }}
      />

      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">Local SEO &amp; AI automation agency · Brisbane, Australia</p>
              <h1>
                Get Found. <span className="accent">Get More Customers.</span> Grow on Autopilot.
              </h1>
              <p className="lead">
                We help Australian local businesses show up on Google Maps, stay active on social media and answer every enquiry, without adding hours to your week.
              </p>
            </div>
            <ul className="hero-points">
              <li><span className="tick">✓</span>Local SEO that keeps your Google Business Profile complete, active and ranking</li>
              <li><span className="tick">✓</span>Heatmap reports that show exactly where customers can find you</li>
              <li><span className="tick">✓</span>AI that answers calls, books appointments and follows up for you</li>
            </ul>
            <div className="btn-row">
              <Link className="btn btn-primary btn-lg" href="/free-seo-audit">Get Your Free Local SEO Audit</Link>
              <Link className="btn btn-ghost btn-lg" href="/local-seo">See Local SEO: A$299/month</Link>
            </div>
            <p className="small muted">No obligation · Report emailed to you · No ranking guarantees, just honest data</p>
          </div>
          <div>
            <div className="only-desktop">
              <VideoPlayer src="/media/local-seo-16x9.mp4" poster="/media/local-seo-16x9.jpg" title="Local SEO by Sell More Studio" ratio="16x9" duration="1:15" priority />
            </div>
            <div className="only-mobile" style={{ maxWidth: 320, margin: "0 auto" }}>
              <VideoPlayer src="/media/local-seo-9x16.mp4" poster="/media/local-seo-9x16.jpg" title="Local SEO by Sell More Studio" ratio="9x16" duration="1:15" />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section bg-paper border-y" id="services">
        <span id="pricing" /><span id="industries" /><span id="scenarios" />
        <div className="wrap stack-lg">
          <div className="center stack">
            <p className="eyebrow">Four services, clear prices</p>
            <h2>Everything a local business needs to win more customers online</h2>
            <p className="lead">Start with Local SEO, add social media or an AI receptionist when you&apos;re ready. All prices in AUD.</p>
          </div>
          <div className="grid-products">
            <article className="card card-feature product">
              <span className="badge badge-solid" style={{ alignSelf: "flex-start" }}>Most popular · Start here</span>
              <h3>{LOCAL_SEO.name}</h3>
              <div className="price">{LOCAL_SEO.price}<small> per month</small></div>
              <p className="muted">Get found on Google Maps and Google Search by more nearby customers.</p>
              <ul>
                <li>Google Maps SEO &amp; Business Profile optimisation</li>
                <li>Geo-grid heatmap ranking reports</li>
                <li>Competitor analysis &amp; citation management</li>
                <li>Automated AI Google review responses</li>
                <li>Automated Google posts, AI photos &amp; videos</li>
                <li>Monthly performance monitoring</li>
              </ul>
              <Link className="btn btn-primary" href="/local-seo">Explore Local SEO</Link>
            </article>
            <article className="card product">
              <span className="badge" style={{ alignSelf: "flex-start" }}>5 platforms, 1 system</span>
              <h3>{SOCIAL.name}</h3>
              <div className="price">{SOCIAL.price}<small> per month</small></div>
              <p className="muted">Consistent content on every platform without posting every day.</p>
              <ul>
                <li>Facebook, Instagram, TikTok, YouTube, LinkedIn</li>
                <li>AI content and short-form video creation</li>
                <li>Automated scheduling &amp; content calendar</li>
                <li>Auto-replies on supported platforms</li>
                <li>Enquiries routed to one inbox</li>
                <li>Performance reporting</li>
              </ul>
              <Link className="btn btn-ghost" href="/social-media-automation">Explore Social Media</Link>
            </article>
            <article className="card product">
              <span className="badge" style={{ alignSelf: "flex-start" }}>Answers 24/7</span>
              <h3>{RECEPTIONIST.name}</h3>
              <div className="price">{RECEPTIONIST.price}<small> per month</small></div>
              <p className="muted">Every call and enquiry answered, booked and followed up.</p>
              <ul>
                <li>24/7 AI phone receptionist</li>
                <li>Missed call text back</li>
                <li>Online booking &amp; appointment scheduling</li>
                <li>Reminders, follow-ups &amp; rebooking</li>
                <li>CRM &amp; workflow automation</li>
                <li>Website chat automation</li>
              </ul>
              <Link className="btn btn-ghost" href="/ai-receptionist-brisbane">Explore AI Receptionist</Link>
            </article>
            <article className="card product">
              <span className="badge" style={{ alignSelf: "flex-start" }}>Website + bookings</span>
              <h3>{WEBSITE.name}</h3>
              <div className="price">{WEBSITE.price}<small> one-time setup</small></div>
              <p className="muted">{WEBSITE.tagline}</p>
              <ul>
                <li>Professional, mobile-friendly website</li>
                <li>Online booking system built in</li>
                <li>Basic SEO &amp; AEO setup</li>
                <li>Enquiry forms into your CRM</li>
                <li>Add AI phone answering &amp; chatbot</li>
                <li>Add reminders &amp; follow-ups</li>
              </ul>
              <p className="tiny muted">Monthly fees depend on the services and automation you choose.</p>
              <Link className="btn btn-ghost" href="/website-booking-system">Explore Websites</Link>
            </article>
          </div>
          <p className="center tiny muted">Social Media and AI Receptionist plans are quoted to your platforms, content volume and integrations; any setup fee is agreed before you start. Website &amp; Smart Booking System: one-time setup from A$499; ongoing monthly fees depend on the services, integrations and automation features you choose.</p>
        </div>
      </section>

      {/* AUDIT CTA */}
      <section className="section-sm">
        <div className="wrap">
          <div className="cta-band">
            <div className="stack">
              <h2>Is your business showing up when locals search?</h2>
              <p className="lead">Get a free Local SEO audit: your Google Business Profile, your Google Maps visibility around your location, and the competitors taking your customers, with the first things to fix.</p>
            </div>
            <div className="btn-row">
              <Link className="btn btn-primary btn-lg" href="/free-seo-audit">Get Your Free Local SEO Audit</Link>
            </div>
          </div>
        </div>
      </section>

      {/* HEATMAP */}
      <section className="section">
        <div className="wrap">
          <HeatmapShowcase />
        </div>
      </section>

      {/* SOCIAL PLATFORMS */}
      <section className="section bg-paper border-y">
        <div className="wrap split">
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">Social Media Automation</p>
              <h2>{SOCIAL.tagline}</h2>
              <p className="lead">Your content is planned, created and scheduled across every platform from one system. Comments and messages on supported platforms get an instant reply, and every enquiry lands in one inbox.</p>
            </div>
            <div className="platforms">
              {SOCIAL.platforms.map((p) => (
                <span className="platform" key={p.name}><BrandIcon name={p.name} />{p.name}</span>
              ))}
            </div>
            <div className="btn-row"><Link className="btn btn-primary" href="/social-media-automation">See how it works</Link></div>
          </div>
          <div className="grid-2">
            {[
              ["No daily posting", "Content is queued weeks ahead and published for you."],
              ["Made for each platform", "One idea becomes a Reel, a Short, a post and a LinkedIn update."],
              ["Enquiries in one place", "Messages from connected accounts are tracked as leads."],
              ["Clear reporting", "Reach, engagement and enquiries by platform."],
            ].map(([t, d]) => (
              <div className="card" key={t}><h3 style={{ fontSize: "1.05rem" }}>{t}</h3><p className="muted small">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO SHOWCASE */}
      <section className="section">
        <div className="wrap stack-lg">
          <div className="center stack">
            <p className="eyebrow">Creative content showcase</p>
            <h2>Videos we make for local businesses</h2>
            <p className="lead">From clear service explainers to story-driven short videos with a twist, made to be watched to the end and shared.</p>
          </div>
          <div className="grid-3">
            <figure className="stack" style={{ margin: 0 }}>
              <VideoPlayer src="/media/local-seo-9x16.mp4" poster="/media/local-seo-9x16.jpg" title="Local SEO explainer" ratio="9x16" duration="1:15" />
              <figcaption className="center"><b>Service explainer</b><br /><span className="small muted">Local SEO promo with real (anonymised) heatmap data</span></figcaption>
            </figure>
            <figure className="stack" style={{ margin: 0 }}>
              <VideoPlayer src="/media/ai-receptionist-9x16.mp4" poster="/media/ai-receptionist-9x16.jpg" title="AI receptionist for tradies" ratio="9x16" duration="0:46" />
              <figcaption className="center"><b>Industry promo</b><br /><span className="small muted">AI receptionist for Australian tradies</span></figcaption>
            </figure>
            <figure className="stack" style={{ margin: 0 }}>
              <VideoPlayer src="/media/grandmas-80th-9x16.mp4" poster="/media/grandmas-80th-9x16.jpg" title="Grandma's 80th: short drama with a twist" ratio="9x16" duration="1:01" />
              <figcaption className="center"><b>Short drama with a twist</b><br /><span className="small muted">AI-generated story skit, brand revealed at the end</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="section bg-paper border-y">
        <div className="wrap stack-lg">
          <div className="center stack">
            <p className="eyebrow">Real results, anonymised</p>
            <h2>What our systems are doing for local businesses</h2>
            <p className="lead">We keep client names private. These are real, verified outcomes described without identifying details.</p>
          </div>
          <div className="grid-3">
            <div className="quote-card stack">
              <div className="kpi">22</div>
              <p><b>online bookings in two weeks</b></p>
              <p className="muted small">In its first two weeks with an online booking page, a local massage shop received 22 online bookings (21 confirmed).</p>
            </div>
            <div className="quote-card stack">
              <div className="kpi">24/7</div>
              <p><b>phone bookings into the live roster</b></p>
              <p className="muted small">A Brisbane massage clinic now takes real phone bookings through its AI receptionist. Before it offers a time, it checks which therapists are rostered and free.</p>
            </div>
            <div className="quote-card stack">
              <div className="kpi">169</div>
              <p><b>search points per heatmap report</b></p>
              <p className="muted small">Our 13 × 13 geo-grid reports check a business&apos;s Google Maps ranking from 169 points around it, so owners see real coverage instead of a single number.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="wrap stack-lg">
          <div className="center stack">
            <p className="eyebrow">How it works</p>
            <h2>From free audit to more customers in four steps</h2>
          </div>
          <ol className="steps">
            <li><h3>Free audit</h3><p>We check your Google profile, your Maps rankings around you and your top competitors.</p></li>
            <li><h3>Clear plan</h3><p>You get the findings and a simple plan: what to fix first and which service fits.</p></li>
            <li><h3>We set it up</h3><p>We optimise your profile, connect your platforms and switch on the automations.</p></li>
            <li><h3>Grow on autopilot</h3><p>Ongoing posts, reviews, content and follow-ups, with reports showing what changed.</p></li>
          </ol>
          <div className="center btn-row"><Link className="btn btn-primary btn-lg" href="/free-seo-audit">Start with a free audit</Link></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-paper border-y">
        <div className="wrap wrap-narrow stack-lg">
          <div className="center stack">
            <p className="eyebrow">FAQ</p>
            <h2>Questions business owners ask us</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <div className="wrap split">
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">Contact</p>
              <h2>Tell us about your business</h2>
              <p className="lead">Send us a few details and we&apos;ll reply within one business day. Prefer to talk? Message us on WhatsApp or book a free 15-minute call.</p>
            </div>
            <div className="btn-row">
              <a className="btn btn-wa" href={whatsappLink()} rel="noopener">WhatsApp +61 421 435 858</a>
              <a className="btn btn-ghost" href={BOOK_CALL_URL} rel="noopener">Book a 15-minute call</a>
            </div>
            <p className="note small">Want to hear the AI receptionist first? Call Sophie, our AI receptionist, on <a className="text-link" href={DEMO_TEL}>{DEMO_DISPLAY}</a>.</p>
          </div>
          <div className="form-card">
            <LeadForm kind="contact" />
          </div>
        </div>
      </section>
    </>
  );
}

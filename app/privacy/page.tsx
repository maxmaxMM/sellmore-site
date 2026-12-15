import type { Metadata } from "next";
import Breadcrumbs from "../components/site/Breadcrumbs";
import { EMAIL } from "../lib/brand";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Sell More Studio" },
  description: "How Sell More Studio collects, uses and protects personal information submitted through sellmorestudio.com.",
  alternates: { canonical: "/privacy" },
  openGraph: { title: "Privacy Policy | Sell More Studio", description: "How Sell More Studio collects, uses and protects personal information submitted through sellmorestudio.com.", url: "/privacy", images: [{ url: "/media/local-seo-16x9.jpg", width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", title: "Privacy Policy | Sell More Studio", description: "How Sell More Studio collects, uses and protects personal information submitted through sellmorestudio.com." },
};

export default function PrivacyPage() {
  return (
    <section className="section-sm">
      <div className="wrap wrap-narrow stack-lg">
        <div className="stack">
          <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy" }]} />
          <h1 style={{ fontSize: "2.4rem" }}>Privacy Policy</h1>
          <p className="muted small">Last updated: 15 December 2026</p>
          <p>Sell More Studio (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is based in Brisbane, Queensland. We respect your privacy and handle personal information in line with the Australian Privacy Principles in the <i>Privacy Act 1988</i> (Cth). This policy explains what we collect through sellmorestudio.com and what we do with it.</p>
        </div>
        <div className="stack">
          <h2 style={{ fontSize: "1.5rem" }}>What we collect</h2>
          <p>When you submit a form (for example the free Local SEO audit or the contact form) we collect what you enter: your name, email, phone number, business name, business address or suburb, and optionally your website, Google Maps listing, target keyword and message. We also record how you found us (such as the page you landed on, the referring website and campaign tags) and, if you consent to analytics cookies in your browser, anonymous usage data through Google Analytics.</p>
          <p>For a free Local SEO audit we also look up publicly available information about your business, such as your Google Business Profile and its Google Maps rankings.</p>
        </div>
        <div className="stack">
          <h2 style={{ fontSize: "1.5rem" }}>How we use it</h2>
          <ul style={{ paddingLeft: 20, display: "grid", gap: 6 }}>
            <li>To prepare and send your audit, reply to your enquiry and provide our services.</li>
            <li>To send you a confirmation of your request and related follow-up about it.</li>
            <li>To send marketing emails or messages <b>only if you tick the marketing option</b>. You can unsubscribe at any time using the link in any email, or by contacting us.</li>
            <li>To understand which pages and campaigns bring enquiries, so we can improve the website.</li>
          </ul>
        </div>
        <div className="stack">
          <h2 style={{ fontSize: "1.5rem" }}>Who we share it with</h2>
          <p>We do not sell your personal information. We use trusted service providers to run our business, who may store data outside Australia (including in the United States): our CRM and email platform (HighLevel), website hosting (Vercel), Google (Analytics and Google Business Profile data) and data providers we use to check public search rankings. They may use the information only to provide their service to us.</p>
        </div>
        <div className="stack">
          <h2 style={{ fontSize: "1.5rem" }}>Keeping it safe, access and correction</h2>
          <p>We take reasonable steps to protect your information from misuse, loss and unauthorised access. You can ask to access or correct the personal information we hold about you, or ask us to delete it, by emailing <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        </div>
        <div className="stack">
          <h2 style={{ fontSize: "1.5rem" }}>Questions or complaints</h2>
          <p>Contact us at <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a> or on WhatsApp +61 421 435 858. If you&apos;re not satisfied with our response, you can contact the Office of the Australian Information Commissioner at <a className="text-link" href="https://www.oaic.gov.au" rel="noopener">oaic.gov.au</a>.</p>
        </div>
      </div>
    </section>
  );
}

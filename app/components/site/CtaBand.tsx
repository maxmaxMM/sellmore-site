import Link from "next/link";
import { whatsappLink } from "../../lib/brand";

export default function CtaBand({ title = "See where you show up on Google Maps", text = "Get a free Local SEO audit for your business: your Google Business Profile, your local rankings and your top competitors, with the first things to fix." }: { title?: string; text?: string }) {
  return (
    <section className="section-sm">
      <div className="wrap">
        <div className="cta-band">
          <div className="stack">
            <h2>{title}</h2>
            <p className="lead">{text}</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn-primary btn-lg" href="/free-seo-audit">Get Your Free Local SEO Audit</Link>
            <a className="btn btn-ghost btn-lg" href={whatsappLink()} rel="noopener">WhatsApp us</a>
          </div>
        </div>
      </div>
    </section>
  );
}

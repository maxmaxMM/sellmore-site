import Image from "next/image";
import Link from "next/link";
import { BOOK_CALL_URL, DEMO_DISPLAY, DEMO_TEL, EMAIL, TAGLINE, WHATSAPP_DISPLAY, whatsappLink } from "../../lib/brand";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div className="stack">
            <Image src="/media/logo-dark-bg.png" alt="Sell More Studio" width={120} height={78} style={{ height: 52, width: "auto" }} />
            <p>Local SEO and AI business automation for Australian businesses. Based in Brisbane, Queensland, working with local businesses Australia-wide.</p>
            <p className="tiny">{TAGLINE}</p>
          </div>
          <div>
            <p className="ftr-h">Services</p>
            <ul>
              <li><Link href="/local-seo">Local SEO Automation</Link></li>
              <li><Link href="/social-media-automation">Social Media Automation</Link></li>
              <li><Link href="/ai-receptionist-brisbane">AI Receptionist</Link></li>
              <li><Link href="/free-seo-audit">Free Local SEO Audit</Link></li>
            </ul>
          </div>
          <div>
            <p className="ftr-h">Company</p>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href={BOOK_CALL_URL} rel="noopener">Book a 15-minute call</a></li>
              <li><a href="/checkup.html?src=footer">Google Profile checkup</a></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <p className="ftr-h">Talk to us</p>
            <ul>
              <li><a href={whatsappLink()} rel="noopener">WhatsApp {WHATSAPP_DISPLAY}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href={DEMO_TEL}>Try our AI receptionist: {DEMO_DISPLAY}</a></li>
              <li>Brisbane, QLD, Australia</li>
            </ul>
          </div>
        </div>
        <div className="ftr-base">
          <span>© {new Date().getFullYear()} Sell More Studio. Prices in Australian dollars (AUD).</span>
          <span>We never guarantee a #1 ranking. Nobody honestly can.</span>
        </div>
      </div>
    </footer>
  );
}

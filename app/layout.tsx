import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./site.css";
import Header from "./components/site/Header";
import Footer from "./components/site/Footer";
import WhatsAppFloat from "./components/site/WhatsAppFloat";
import JsonLd from "./components/site/JsonLd";
import Analytics from "./components/site/Analytics";
import AttributionCapture from "./components/AttributionCapture";
import { EMAIL, POSITIONING, SITE_URL, SOCIAL_PROFILES, TAGLINE } from "./lib/brand";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["500", "600", "700"] });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const description =
  "Sell More Studio is a Brisbane Local SEO and AI business automation agency for Australian businesses. Local SEO from A$299/month, social media automation from A$300/month, an AI receptionist from A$200/month and websites with online booking from A$499. Free Local SEO audit.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Local SEO & AI Automation Agency Brisbane | Sell More Studio",
    template: "%s | Sell More Studio",
  },
  description,
  applicationName: "Sell More Studio",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  icons: { icon: "/favicon.png?v=10", shortcut: "/favicon.png?v=10", apple: "/favicon.png?v=10" },
  openGraph: {
    title: "Sell More Studio | " + TAGLINE,
    description,
    url: SITE_URL,
    siteName: "Sell More Studio",
    locale: "en_AU",
    type: "website",
    images: [{ url: "/media/local-seo-16x9.jpg", width: 1280, height: 720, alt: "Sell More Studio Local SEO" }],
  },
  twitter: { card: "summary_large_image", images: ["/media/local-seo-16x9.jpg"] },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: "#0057FD", width: "device-width", initialScale: 1 };

const org = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#org`,
      name: "Sell More Studio",
      alternateName: "Sell More Studio Brisbane",
      slogan: TAGLINE,
      description: `${POSITIONING}. Local SEO and Google Maps SEO, social media automation, AI receptionist and booking automation, and websites with smart booking systems for local businesses in Brisbane, Queensland and across Australia.`,
      url: SITE_URL,
      logo: `${SITE_URL}/media/logo-light-bg.png`,
      image: `${SITE_URL}/media/local-seo-16x9.jpg`,
      email: EMAIL,
      sameAs: SOCIAL_PROFILES.map((p) => p.url),
      telephone: "+61421435858",
      priceRange: "A$200–A$600 per month; websites from A$499 one-time",
      currenciesAccepted: "AUD",
      address: { "@type": "PostalAddress", addressLocality: "Brisbane", addressRegion: "QLD", addressCountry: "AU" },
      areaServed: [
        { "@type": "City", name: "Brisbane" },
        { "@type": "State", name: "Queensland" },
        { "@type": "Country", name: "Australia" },
      ],
      knowsAbout: ["Local SEO", "Google Maps SEO", "Google Business Profile optimisation", "Geo-grid rank tracking", "Social media automation", "AI receptionist", "Missed call text back", "Online booking systems", "Website design", "CRM automation", "GoHighLevel"],
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: "+61421435858", email: EMAIL, areaServed: "AU", availableLanguage: ["English", "Mandarin Chinese"] }],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Sell More Studio services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Local SEO Automation", url: `${SITE_URL}/local-seo` }, priceSpecification: { "@type": "UnitPriceSpecification", price: "299", priceCurrency: "AUD", unitText: "MONTH" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media Automation", url: `${SITE_URL}/social-media-automation` }, priceSpecification: { "@type": "UnitPriceSpecification", minPrice: "300", maxPrice: "600", priceCurrency: "AUD", unitText: "MONTH" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Receptionist & Business Automation", url: `${SITE_URL}/ai-receptionist-brisbane` }, priceSpecification: { "@type": "UnitPriceSpecification", minPrice: "200", priceCurrency: "AUD", unitText: "MONTH" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website & Smart Booking System", url: `${SITE_URL}/website-booking-system` }, price: "499", priceCurrency: "AUD", description: "One-time setup from A$499. Ongoing monthly fees depend on the services, integrations and automation features you choose." },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Free Local SEO Audit", url: `${SITE_URL}/free-seo-audit` }, price: "0", priceCurrency: "AUD" },
        ],
      },
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "Sell More Studio", inLanguage: "en-AU", publisher: { "@id": `${SITE_URL}/#org` } },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={`${display.variable} ${body.variable}`}>
      <body className="site">
        <JsonLd data={org} />
        <AttributionCapture />
        <a href="#main" className="hp">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Analytics />
      </body>
    </html>
  );
}

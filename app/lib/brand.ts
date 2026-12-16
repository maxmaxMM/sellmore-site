/** Single source of truth for the 2026-12 site: brand facts, prices and service lists.
 *  Prices and service scope come from Max's 2026-12-15 brief. Change them here only. */

export const SITE_URL = "https://www.sellmorestudio.com";
export const BRAND = "Sell More Studio";
export const TAGLINE = "Get Found. Get More Customers. Grow on Autopilot.";
export const POSITIONING = "Local SEO & AI Business Automation Agency for Australian Businesses";

export const WHATSAPP_NUMBER = "61421435858";
export const WHATSAPP_DISPLAY = "+61 421 435 858";
export const whatsappLink = (text = "Hi Sell More Studio, I'd like to talk about getting more customers.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
export const DEMO_TEL = "tel:+61485023626";
export const DEMO_DISPLAY = "0485 023 626";
export const EMAIL = "sellmorestudiosupport@gmail.com";
export const BOOK_CALL_URL = "https://link.sellmorestudio.com/widget/bookings/sell-more-studio-demo-call";

export const SOCIAL_PROFILES = [
  { name: "Facebook", url: "https://www.facebook.com/SellMoreStudio/" },
  { name: "Instagram", url: "https://www.instagram.com/sellmorestudio/" },
  { name: "TikTok", url: "https://www.tiktok.com/@sellmore.studio" },
  { name: "YouTube", url: "https://www.youtube.com/@sellmorestudio" },
] as const;

export const NAV = [
  { href: "/local-seo", label: "Local SEO" },
  { href: "/social-media-automation", label: "Social Media" },
  { href: "/ai-receptionist-brisbane", label: "AI Receptionist" },
  { href: "/website-booking-system", label: "Websites" },
  { href: "/free-seo-audit", label: "Free SEO Audit" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export type Feature = { title: string; body: string };

export const LOCAL_SEO = {
  name: "Local SEO Automation",
  price: "A$299",
  cadence: "/month",
  href: "/local-seo",
  summary:
    "Show up when nearby customers search Google and Google Maps. We keep your Business Profile complete and active, track where you rank street by street, and handle the weekly work most owners never get to.",
  features: [
    { title: "Google Maps SEO", body: "Work aimed at the Google Maps results people see when they search for your service nearby, so more of them find your listing before a competitor's." },
    { title: "Google Business Profile Optimisation & Management", body: "Categories, services, description, hours, photos, booking link and attributes set up properly (what many people still call Google My Business management), then kept accurate as your business changes." },
    { title: "Local Keyword & Service Optimisation", body: "We match your profile and services to the words local customers actually type, such as “remedial massage near me” or “emergency plumber Brisbane”." },
    { title: "Geo-Grid Heatmap Ranking Reports", body: "A map of search points around your business showing where you appear in the top 3, on page one, or not at all. You see your real coverage, not a single average number." },
    { title: "Competitor Analysis", body: "Which nearby businesses outrank you, how many reviews they have, and what their profiles do that yours doesn't." },
    { title: "Business Directory & Citation Management", body: "Your name, address and phone kept consistent across the online directories Google cross-checks." },
    { title: "Google Review Management", body: "Every new review tracked in one place, so nothing sits unanswered and you spot a problem early." },
    { title: "AI-Powered Automated Google Review Responses", body: "Every new Google review gets a prompt, polite reply written by AI in your business's tone and posted automatically, so no review is left unanswered." },
    { title: "Google Review Generation Support", body: "Review links, QR codes and well-timed requests that make it easy for happy customers to leave a review." },
    { title: "Automated Google Business Posts", body: "Regular updates, offers and news posted to your profile so it stays active and gives searchers a reason to choose you." },
    { title: "AI Image & Photo Optimisation", body: "Your photos enhanced and prepared for your profile, so the listing looks current and professional." },
    { title: "AI Promotional Video Generation", body: "Short promotional videos made from your business details and images, ready for your profile and socials." },
    { title: "Social Media Content Automation", body: "Content from your SEO work reused on your connected social accounts, so you stay visible without extra effort." },
    { title: "Local SEO Performance Monitoring", body: "Ongoing tracking of rankings, profile activity and reviews, with a clear report on what changed and what we're doing next." },
  ] satisfies Feature[],
};

export const SOCIAL = {
  name: "Social Media Automation",
  price: "A$300–600",
  cadence: "/month",
  href: "/social-media-automation",
  tagline: "One System. Multiple Platforms. Automated Marketing.",
  summary:
    "We plan, create and schedule your content across Facebook, Instagram, TikTok, YouTube and LinkedIn from one system, and route enquiries back to you, so you don't have to post platform by platform every day.",
  platforms: [
    { name: "Facebook" },
    { name: "Instagram" },
    { name: "TikTok" },
    { name: "YouTube" },
    { name: "LinkedIn" },
  ],
  features: [
    { title: "Social Media Account Setup & Integration", body: "We connect your business accounts to one publishing system and check each profile is set up to bring enquiries in." },
    { title: "Multi-Platform Content Publishing", body: "One piece of content goes out to every connected platform, formatted for each one." },
    { title: "AI Content Creation", body: "Posts, captions and graphics written for your business and your customers, in Australian English." },
    { title: "Short-Form Video Creation", body: "Reels, TikToks and Shorts: promotional clips, explainers and story-style videos with a twist." },
    { title: "Automated Content Scheduling", body: "Content is queued in advance and published at sensible times, without anyone logging in each day." },
    { title: "Content Repurposing", body: "One video or idea turned into several formats: a Reel, a Short, a Facebook post and a LinkedIn update." },
    { title: "Social Media Content Calendar", body: "A clear plan of what goes out and when, so you can see the month ahead and request changes." },
    { title: "Automated Comment & Message Responses", body: "Instant replies to common comments and messages on platforms that support it (currently Facebook and Instagram)." },
    { title: "Customer Enquiry Management", body: "Messages from your connected social accounts land in one inbox and are tracked as leads, so none go missing." },
    { title: "Social Media Performance Reporting", body: "Reach, engagement and enquiries by platform, so you can see what's working." },
  ] satisfies Feature[],
};

export const RECEPTIONIST = {
  name: "AI Receptionist & Business Automation",
  price: "From A$200",
  cadence: "/month",
  href: "/ai-receptionist-brisbane",
  summary:
    "An AI receptionist that answers your phone 24/7, plus the booking, reminder and follow-up automations behind it, so enquiries turn into appointments even when you're busy or closed.",
  features: [
    { title: "24/7 AI Phone Receptionist", body: "Answers calls when you're with a customer, on the tools or closed. It answers common questions, takes details and books or sends a booking link." },
    { title: "Missed Call Text Back", body: "If a call is missed, the caller gets a text straight away so the enquiry doesn't go to the next business. Depends on your phone and SMS setup." },
    { title: "AI Customer Enquiry Handling", body: "Questions about prices, hours, services and parking answered consistently, and the lead captured." },
    { title: "Online Booking Systems", body: "A mobile-friendly booking page linked from your website, Google profile and socials." },
    { title: "Appointment Scheduling", body: "Bookings go straight into your calendar, respecting your hours and staff availability." },
    { title: "Appointment Reminders", body: "Automatic reminders before each appointment to cut no-shows." },
    { title: "Automated Customer Follow-Ups", body: "Thank-you messages and review requests after each visit." },
    { title: "Customer Rebooking & Reactivation", body: "Gentle prompts to regulars who are due back, and to customers you haven't seen for a while." },
    { title: "CRM & Business Workflow Automation", body: "Every customer and enquiry in one CRM, with the repetitive admin automated." },
    { title: "Website Chat & Messaging Automation", body: "A chat widget that answers website visitors and captures their details around the clock." },
  ] satisfies Feature[],
  industries: ["Massage clinics", "Beauty salons", "Nail salons", "Clinics & allied health", "Trades", "Mobile & home services", "Other local businesses"],
};

export const WEBSITE = {
  name: "Website & Smart Booking System",
  price: "From A$499",
  cadence: "one-time setup",
  href: "/website-booking-system",
  tagline: "More Than a Website. A Complete Business System.",
  priceNote: "One-time setup from A$499. Ongoing monthly fees depend on the services, integrations and automation features you choose.",
  summary:
    "A professional, mobile-friendly website with an online booking system built in, set up for Google and AI search from day one, and ready to grow into AI call answering, chat, CRM, reminders and follow-ups when you need them.",
  features: [
    { title: "Professional Website Design", body: "A clean, modern website built around your services, prices, photos and brand, written so customers understand what you do and how to book." },
    { title: "Mobile-Friendly & Fast", body: "Designed for phones first, because that's where most local customers find and book you. Fast loading on mobile data." },
    { title: "Basic SEO & AEO Setup", body: "Page titles, descriptions, headings, structured data, sitemap and Google Search Console set up, with clear answers that Google and AI search tools can quote." },
    { title: "Online Booking System", body: "Customers choose a service and time and book on their phone, 24/7, with confirmations sent automatically." },
    { title: "Booking Links Everywhere", body: "The same booking link on your website, Google Business Profile, Facebook and Instagram, so every visit can become a booking." },
    { title: "Enquiry Forms Into Your CRM", body: "Contact and enquiry forms send every lead into one CRM, so nothing sits in an inbox and gets forgotten." },
    { title: "Expand With AI Phone Answering", body: "Add a 24/7 AI receptionist that answers calls, answers questions and books appointments." },
    { title: "Expand With an AI Chatbot", body: "Add a website chat that answers common questions and captures leads around the clock." },
    { title: "Expand With Reminders & Follow-Ups", body: "Add appointment reminders, thank-you messages, review requests, rebooking prompts and other business automation." },
  ] satisfies Feature[],
};

export const PRODUCTS = [LOCAL_SEO, SOCIAL, RECEPTIONIST, WEBSITE] as const;

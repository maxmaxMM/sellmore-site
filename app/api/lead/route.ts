import { NextResponse } from "next/server";
import { INTEREST_LABEL, ghlConfig, writeLead, type LeadInput } from "../../lib/ghl";

export const runtime = "nodejs";
export const maxDuration = 30;

// Fallback when GHL_TOKEN is not configured: the existing, live n8n intake (okL55gVigmD0Wzlz),
// which already upserts the contact in Sell More's GHL, adds a Marketing Pipeline opportunity and emails Max.
const N8N_INTAKE = "https://sellmorestudio.app.n8n.cloud/webhook/website-enquiry";

// Abuse limits. Per-IP and per-instance limits live in memory (serverless instances don't share it);
// the cross-instance backstop is in GHL itself: a contact that submitted in the last 10 minutes is skipped,
// within 24 h it gets no second task/email, and there is never more than one open opportunity.
const hits = new Map<string, number[]>();
function limited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(key, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > max;
}

const ok = (extra: Record<string, unknown> = {}) => NextResponse.json({ ok: true, ...extra });
const bad = (status: number, message: string) => NextResponse.json({ ok: false, message }, { status });

const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function normalisePhone(raw: string) {
  const d = raw.replace(/[^\d+]/g, "");
  if (/^\+\d{8,15}$/.test(d)) return d;
  if (/^0[2-478]\d{8}$/.test(d)) return "+61" + d.slice(1);
  if (/^61\d{9}$/.test(d)) return "+" + d;
  return "";
}

function allowedOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // some privacy browsers omit it; other checks still apply
  try {
    const host = new URL(origin).hostname;
    return host === "www.sellmorestudio.com" || host === "sellmorestudio.com" || host.endsWith(".vercel.app") || host === "localhost" || host === "127.0.0.1";
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!allowedOrigin(req)) return bad(403, "Forbidden");
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited("all", 60, 3600_000)) return bad(429, "We're receiving a lot of requests right now. Please try again shortly or message us on WhatsApp.");
  if (limited(`ip:${ip}`, 5, 3600_000)) return bad(429, "Too many requests. Please try again later or message us on WhatsApp.");

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return bad(400, "Invalid request");
  }

  // Bots: only a filled honeypot (a hidden field people never see) is dropped, with a log line.
  // A very fast form (browser autofill can take under 2 s) is still saved, but tagged for a human check.
  if (str(b.company_site)) {
    console.warn("lead_dropped_honeypot", JSON.stringify({ ip, business: str(b.business_name, 80) }));
    return ok();
  }
  const suspiciousSpeed = Number(b.elapsed_ms || 0) < 1500;

  const kind = b.kind === "audit" ? "audit" : "contact";
  const name = str(b.contact_name, 100);
  const email = str(b.email, 150).toLowerCase();
  const phone = normalisePhone(str(b.phone, 30));
  const businessName = str(b.business_name, 120);
  const suburb = str(b.suburb, 200);
  if (!businessName || !suburb || !name) return bad(400, "Please fill in your business name, address or suburb, and your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return bad(400, "Please enter a valid email address.");
  if (!phone) return bad(400, "Please enter a valid phone number, e.g. 0412 345 678.");
  if (limited(`email:${email}`, 3, 24 * 3600_000)) return ok();

  const [firstName, ...rest] = name.split(/\s+/);
  const attribution: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "referrer", "landing_page", "gclid", "fbclid", "src", "first_seen"]) {
    const v = str(b[k], 300);
    if (v) attribution[k] = v;
  }
  const lead: LeadInput = {
    kind,
    businessName,
    suburb,
    mapsUrl: str(b.maps_url, 500),
    website: str(b.website, 200),
    firstName,
    lastName: rest.join(" "),
    email,
    phone,
    keyword: str(b.keyword, 100),
    interest: str(b.interest, 40),
    message: str(b.message, 2000),
    marketingConsent: b.marketing_consent === "yes",
    attribution,
    page: str(b.page, 100) || "/",
    suspicious: suspiciousSpeed,
  };

  const cfg = ghlConfig();
  if (cfg) {
    try {
      const r = await writeLead(cfg, lead);
      console.log("lead_ok", JSON.stringify({ kind, contactId: r.contactId, status: r.status, steps: r.steps, failures: r.failures }));
      return ok();
    } catch (e) {
      // The contact itself could not be written to GHL: hand the lead to the n8n intake so it is never lost.
      console.error("lead_ghl_failed_falling_back", String(e), JSON.stringify({ kind, businessName, email }));
    }
  }
  try {
    // Fallback: existing n8n intake (same field names as the old /get-started form).
    const form = new URLSearchParams({
      business_name: businessName,
      business_type: "Other",
      phone,
      email,
      service: kind === "audit" ? `Free Local SEO Audit${lead.keyword ? ` (${lead.keyword})` : ""}` : INTEREST_LABEL[lead.interest] || lead.interest,
      hp: "",
      contact_name: name,
      suburb,
      maps_url: lead.mapsUrl,
      website: lead.website,
      message: lead.message,
      marketing_consent: lead.marketingConsent ? "yes" : "no",
      enquiry_page: lead.page,
      ...attribution,
    });
    const res = await fetch(N8N_INTAKE, { method: "POST", body: form, cache: "no-store" });
    if (!res.ok) throw new Error(`n8n ${res.status}`);
    console.log("lead_ok_n8n", kind);
    return ok();
  } catch (e) {
    console.error("lead_failed", String(e));
    return bad(502, "We couldn't save your request just now. Please try again, or message us on WhatsApp on +61 421 435 858.");
  }
}

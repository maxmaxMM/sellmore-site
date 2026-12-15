/** Server-only GoHighLevel client for Sell More Studio's OWN sub-account (location QuxyIk8Dlwm0swsnLDmX).
 *  Token: a Private Integration token in the GHL_TOKEN env var (Vercel, server side only). Never sent to the browser. */

const API = "https://services.leadconnectorhq.com";

export type GhlConfig = {
  token: string;
  locationId: string;
  pipelineId: string;
  stageId: string;
  assignTo?: string;
};

export function ghlConfig(): GhlConfig | null {
  const token = process.env.GHL_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID;
  if (!token || !locationId) return null;
  return {
    token,
    locationId,
    pipelineId: process.env.GHL_PIPELINE_ID || "z9krZEB6KAu1uMqbdtN9", // Marketing Pipeline (existing)
    stageId: process.env.GHL_STAGE_ID || "6e982185-5d24-4d02-b675-ed3417b7c2e9", // New Lead
    assignTo: process.env.GHL_ASSIGN_USER_ID || undefined,
  };
}

async function call<T = Record<string, unknown>>(cfg: GhlConfig, method: string, path: string, body?: unknown, version = "2021-07-28"): Promise<T> {
  const res = await fetch(API + path, {
    method,
    headers: { Authorization: `Bearer ${cfg.token}`, Version: version, "Content-Type": "application/json", Accept: "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`GHL ${method} ${path.split("?")[0]} → ${res.status}: ${text.slice(0, 300)}`);
  return (text ? JSON.parse(text) : {}) as T;
}

// Same-instance guard so a double submit never sends two tasks/emails (the opportunity rule covers the rest).
const recentlyConfirmed = new Map<string, number>();

let fieldCache: { at: number; byName: Record<string, string> } | null = null;

/** Custom field ids by (lower-case) name, cached for 10 minutes. */
export async function customFieldIds(cfg: GhlConfig) {
  if (fieldCache && Date.now() - fieldCache.at < 600_000) return fieldCache.byName;
  const d = await call<{ customFields: { id: string; name: string }[] }>(cfg, "GET", `/locations/${cfg.locationId}/customFields`);
  const byName: Record<string, string> = {};
  for (const f of d.customFields || []) byName[f.name.trim().toLowerCase()] = f.id;
  fieldCache = { at: Date.now(), byName };
  return byName;
}

export type LeadInput = {
  kind: "audit" | "contact";
  businessName: string;
  suburb: string;
  mapsUrl: string;
  website: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  keyword: string;
  interest: string;
  message: string;
  marketingConsent: boolean;
  attribution: Record<string, string>;
  page: string;
};

export const INTEREST_LABEL: Record<string, string> = {
  "local-seo": "Local SEO Automation",
  "social-media": "Social Media Automation",
  "ai-receptionist": "AI Receptionist & Business Automation",
  "not-sure": "Not sure yet",
};

export type LeadResult = { contactId: string; opportunityId?: string; duplicateOpportunity: boolean; confirmationSent: boolean; steps: string[] };

export async function writeLead(cfg: GhlConfig, lead: LeadInput): Promise<LeadResult> {
  const steps: string[] = [];
  const interest = lead.kind === "audit" ? "local-seo" : lead.interest || "not-sure";
  const fields = await customFieldIds(cfg).catch(() => ({} as Record<string, string>));
  const cf: { id: string; field_value: string }[] = [];
  const setField = (name: string, value: string) => {
    const id = fields[name.toLowerCase()];
    if (id && value) cf.push({ id, field_value: value });
  };
  setField("Google Maps Listing", lead.mapsUrl);
  setField("Target Keyword", lead.keyword);
  setField("Service Interest", INTEREST_LABEL[interest] || interest);
  setField("Website Lead Source", [lead.attribution.utm_source, lead.attribution.utm_medium, lead.attribution.utm_campaign].filter(Boolean).join(" / ") || lead.attribution.referrer || "direct");

  // 1. Create or update the contact. GHL de-duplicates on email/phone (location duplicate settings).
  //    Tags are NOT sent here: upsert replaces the tag list, so tags are added separately below.
  const up = await call<{ contact: { id: string }; new?: boolean }>(cfg, "POST", "/contacts/upsert", {
    locationId: cfg.locationId,
    firstName: lead.firstName,
    lastName: lead.lastName || undefined,
    email: lead.email,
    phone: lead.phone,
    companyName: lead.businessName,
    address1: lead.suburb,
    website: lead.website || undefined,
    source: lead.kind === "audit" ? "Website: Free Local SEO Audit" : "Website: Contact form",
    customFields: cf.length ? cf : undefined,
    assignedTo: cfg.assignTo,
  });
  const contactId = up.contact.id;
  steps.push(up.new ? "contact_created" : "contact_updated");

  // 2. Tags by intent, consent and source.
  const tags = ["website-lead", `interest-${interest}`];
  if (lead.kind === "audit") tags.push("local-seo-audit-lead");
  tags.push(lead.marketingConsent ? "marketing-consent" : "no-marketing-consent");
  if (lead.attribution.utm_source) tags.push(`src-${lead.attribution.utm_source.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30)}`);
  await call(cfg, "POST", `/contacts/${contactId}/tags`, { tags });
  steps.push("tags_added");

  // 3. Note with everything the visitor sent, so sales has the full context in GHL.
  const noteLines = [
    `${lead.kind === "audit" ? "FREE LOCAL SEO AUDIT REQUEST" : "WEBSITE ENQUIRY"} (sellmorestudio.com${lead.page})`,
    `Business: ${lead.businessName}`,
    `Address / suburb: ${lead.suburb}`,
    lead.mapsUrl && `Google Maps listing: ${lead.mapsUrl}`,
    lead.website && `Website: ${lead.website}`,
    lead.keyword && `Target service / keyword: ${lead.keyword}`,
    `Interested in: ${INTEREST_LABEL[interest] || interest}`,
    lead.message && `Message: ${lead.message}`,
    `Marketing consent: ${lead.marketingConsent ? "yes" : "no (transactional replies only)"}`,
    `First touch: ${Object.entries(lead.attribution).filter(([, v]) => v).map(([k, v]) => `${k}=${v}`).join(", ") || "none"}`,
    lead.kind === "audit" && "Next: run the scan in Local SEO V2, paste the report link into the contact field 'SEO Audit Report URL', then send it.",
  ].filter(Boolean);
  await call(cfg, "POST", `/contacts/${contactId}/notes`, { body: noteLines.join("\n") });
  steps.push("note_added");

  // 4. One open opportunity per contact in the existing Marketing Pipeline: reuse it, never duplicate.
  let opportunityId: string | undefined;
  let duplicateOpportunity = false;
  let recentDuplicate = false;
  const found = await call<{ opportunities: { id: string; status: string; createdAt?: string; pipelineId?: string }[] }>(
    cfg, "GET", `/opportunities/search?location_id=${cfg.locationId}&contact_id=${contactId}&pipeline_id=${cfg.pipelineId}&status=open&limit=10`,
  ).catch(() => ({ opportunities: [] }));
  const open = (found.opportunities || []).find((o) => o.status === "open");
  if (open) {
    opportunityId = open.id;
    duplicateOpportunity = true;
    recentDuplicate = !!open.createdAt && Date.now() - Date.parse(open.createdAt) < 24 * 3600_000;
    steps.push("opportunity_exists");
  } else {
    const opp = await call<{ opportunity: { id: string } }>(cfg, "POST", "/opportunities/", {
      locationId: cfg.locationId,
      pipelineId: cfg.pipelineId,
      pipelineStageId: cfg.stageId,
      name: `${lead.businessName}: ${lead.kind === "audit" ? "Free Local SEO Audit" : INTEREST_LABEL[interest] || "Website enquiry"}`,
      status: "open",
      contactId,
      source: lead.kind === "audit" ? "Website: Free Local SEO Audit" : "Website: Contact form",
      assignedTo: cfg.assignTo,
    });
    opportunityId = opp.opportunity.id;
    steps.push("opportunity_created");
  }

  const seenAt = recentlyConfirmed.get(contactId);
  if (seenAt && Date.now() - seenAt < 24 * 3600_000) recentDuplicate = true;
  recentlyConfirmed.set(contactId, Date.now());

  // 5. Follow-up task for Max (GHL notifies the assigned user), skipped for a repeat within 24 h.
  if (!recentDuplicate) {
    await call(cfg, "POST", `/contacts/${contactId}/tasks`, {
      title: lead.kind === "audit" ? `Run free Local SEO audit: ${lead.businessName}` : `Reply to website enquiry: ${lead.businessName}`,
      body: noteLines.join("\n"),
      dueDate: new Date(Date.now() + 24 * 3600_000).toISOString(),
      completed: false,
      assignedTo: cfg.assignTo,
    }).then(() => steps.push("task_created"), (e) => steps.push(`task_failed: ${String(e).slice(0, 120)}`));
  }

  // 6. Transactional confirmation email from the Sell More location (logged in the GHL conversation).
  let confirmationSent = false;
  if (!recentDuplicate) {
    try {
      await call(cfg, "POST", "/conversations/messages", {
        type: "Email",
        contactId,
        subject: lead.kind === "audit" ? "We've received your free Local SEO audit request" : "Thanks for contacting Sell More Studio",
        html: confirmationHtml(lead),
      }, "2021-04-15");
      confirmationSent = true;
      steps.push("confirmation_sent");
    } catch (e) {
      steps.push(`confirmation_failed: ${String(e).slice(0, 160)}`);
    }
  } else {
    steps.push("repeat_within_24h: no new task or email");
  }

  return { contactId, opportunityId, duplicateOpportunity, confirmationSent, steps };
}

function esc(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}

function confirmationHtml(lead: LeadInput) {
  const audit = lead.kind === "audit";
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0e1526;max-width:560px">
<p>Hi ${esc(lead.firstName)},</p>
<p>Thanks for ${audit ? `requesting a free Local SEO audit for <b>${esc(lead.businessName)}</b>` : "getting in touch with Sell More Studio"}. We've received your details.</p>
${audit ? `<p>What happens next:</p><ol><li>We check your Google Business Profile and where you appear on Google Maps around ${esc(lead.suburb)}.</li><li>We compare you with the businesses ranking above you.</li><li>We email you the report with the first things worth fixing, usually within one business day.</li></ol>` : `<p>We'll reply within one business day.</p>`}
<p>If you'd like to talk it through, you can book a free 15-minute call: <a href="https://link.sellmorestudio.com/widget/bookings/sell-more-studio-demo-call">book a time</a>, or message us on WhatsApp: <a href="https://wa.me/61421435858">+61 421 435 858</a>.</p>
<p>Kind regards,<br>Max<br>Sell More Studio · Brisbane<br><a href="https://www.sellmorestudio.com">www.sellmorestudio.com</a></p>
<p style="font-size:12px;color:#5b6782">You're receiving this email because you submitted a form on sellmorestudio.com.</p>
</div>`;
}

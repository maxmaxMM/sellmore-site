/** Server-only GoHighLevel client for Sell More Studio's OWN sub-account (location QuxyIk8Dlwm0swsnLDmX).
 *  Token: a Private Integration token in the GHL_TOKEN env var (Vercel, server side only). Never sent to the browser. */

const API = "https://services.leadconnectorhq.com";

export type GhlConfig = {
  token: string;
  locationId: string;
  pipelineId: string;
  stageId: string;
  assignTo?: string;
  alertContactId?: string;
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
    alertContactId: process.env.GHL_ALERT_CONTACT_ID || undefined, // Max's own contact: receives the instant lead alert email
  };
}

class GhlError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** One retry on 429/5xx/network errors; GHL occasionally rate-limits bursts. */
async function call<T = Record<string, unknown>>(cfg: GhlConfig, method: string, path: string, body?: unknown, version = "2021-07-28"): Promise<T> {
  let last: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(API + path, {
        method,
        headers: { Authorization: `Bearer ${cfg.token}`, Version: version, "Content-Type": "application/json", Accept: "application/json" },
        body: body ? JSON.stringify(body) : undefined,
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
      const text = await res.text();
      if (res.ok) return (text ? JSON.parse(text) : {}) as T;
      last = new GhlError(res.status, `GHL ${method} ${path.split("?")[0]} → ${res.status}: ${text.slice(0, 300)}`);
      if (res.status !== 429 && res.status < 500) throw last;
    } catch (e) {
      if (e instanceof GhlError && e.status !== 429 && e.status < 500) throw e;
      last = e;
    }
    await new Promise((r) => setTimeout(r, 800));
  }
  throw last;
}

let fieldCache: { at: number; byName: Record<string, string> } | null = null;

/** Custom field ids by (lower-case) name, cached for 10 minutes. */
async function customFieldIds(cfg: GhlConfig) {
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
  suspicious?: boolean;
};

export const INTEREST_LABEL: Record<string, string> = {
  "local-seo": "Local SEO Automation",
  "social-media": "Social Media Automation",
  "ai-receptionist": "AI Receptionist & Business Automation",
  website: "Website & Smart Booking System",
  "not-sure": "Not sure yet",
};

export type LeadResult = {
  contactId: string;
  status: "new" | "repeat_24h" | "double_submit";
  steps: string[];
  failures: string[];
};

type Contact = { id: string; tags?: string[]; customFields?: { id: string; value?: unknown }[] };

const MIN = 60_000;

export async function writeLead(cfg: GhlConfig, lead: LeadInput): Promise<LeadResult> {
  const steps: string[] = [];
  const failures: string[] = [];
  const soft = async (name: string, fn: () => Promise<unknown>) => {
    try {
      await fn();
      steps.push(name);
    } catch (e) {
      failures.push(`${name}: ${String(e).slice(0, 200)}`);
    }
  };

  const interest = lead.kind === "audit" ? "local-seo" : lead.interest || "not-sure";
  const fields = await customFieldIds(cfg).catch(() => ({}) as Record<string, string>);
  const lastFormFieldId = fields["last website form at"];

  // 0. Existing contact? (email first, then phone). Used for the cross-instance duplicate guard and consent tags.
  let existing: Contact | null = null;
  for (const q of [`email=${encodeURIComponent(lead.email)}`, `number=${encodeURIComponent(lead.phone)}`]) {
    if (existing) break;
    existing = await call<{ contact: Contact | null }>(cfg, "GET", `/contacts/search/duplicate?locationId=${cfg.locationId}&${q}`)
      .then((d) => d.contact || null)
      .catch(() => null);
  }
  const lastAt = existing && lastFormFieldId ? Date.parse(String(existing.customFields?.find((f) => f.id === lastFormFieldId)?.value || "")) : NaN;
  const sinceLast = Number.isFinite(lastAt) ? Date.now() - lastAt : Infinity;
  if (existing && sinceLast < 10 * MIN) {
    // Same person submitted again within 10 minutes (double click, back button, another tab): nothing new to do.
    return { contactId: existing.id, status: "double_submit", steps: ["skipped_double_submit"], failures };
  }
  const repeat24h = sinceLast < 24 * 60 * MIN;

  const cf: { id: string; field_value: string }[] = [];
  const setField = (name: string, value: string) => {
    const id = fields[name.toLowerCase()];
    if (id && value) cf.push({ id, field_value: value });
  };
  setField("Google Maps Listing", lead.mapsUrl);
  setField("Target Keyword", lead.keyword);
  setField("Service Interest", INTEREST_LABEL[interest] || interest);
  setField("Website Lead Source", [lead.attribution.utm_source, lead.attribution.utm_medium, lead.attribution.utm_campaign].filter(Boolean).join(" / ") || lead.attribution.referrer || "direct");
  setField("Last Website Form At", new Date().toISOString());

  // 1. Create or update the contact. This is the one step that must succeed; the caller falls back to n8n if it throws.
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

  // 2. Tags by intent, consent and source. Consent never conflicts: a "yes" removes no-marketing-consent;
  //    an unticked box never overrides consent the person gave before (unsubscribes go through GHL's own DND/unsubscribe).
  const hadConsent = !!existing?.tags?.includes("marketing-consent");
  const tags = ["website-lead", `interest-${interest}`];
  if (lead.kind === "audit") tags.push("local-seo-audit-lead");
  if (lead.suspicious) tags.push("check-possible-bot");
  if (lead.marketingConsent || hadConsent) tags.push("marketing-consent");
  else tags.push("no-marketing-consent");
  if (lead.attribution.utm_source) tags.push(`src-${lead.attribution.utm_source.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30)}`);
  await soft("tags_added", () => call(cfg, "POST", `/contacts/${contactId}/tags`, { tags }));
  if (lead.marketingConsent && existing?.tags?.includes("no-marketing-consent")) {
    await soft("no_consent_tag_removed", () => call(cfg, "DELETE", `/contacts/${contactId}/tags`, { tags: ["no-marketing-consent"] }));
  }

  // 3. Note with everything the visitor sent.
  const noteLines = [
    `${lead.kind === "audit" ? "FREE LOCAL SEO AUDIT REQUEST" : "WEBSITE ENQUIRY"} (sellmorestudio.com${lead.page})`,
    `Business: ${lead.businessName}`,
    `Address / suburb: ${lead.suburb}`,
    lead.mapsUrl && `Google Maps listing: ${lead.mapsUrl}`,
    lead.website && `Website: ${lead.website}`,
    lead.keyword && `Target service / keyword: ${lead.keyword}`,
    `Interested in: ${INTEREST_LABEL[interest] || interest}`,
    lead.message && `Message: ${lead.message}`,
    `Marketing consent: ${lead.marketingConsent ? "yes (ticked on this form)" : hadConsent ? "given earlier" : "no (transactional replies only)"}`,
    `First touch: ${Object.entries(lead.attribution).filter(([, v]) => v).map(([k, v]) => `${k}=${v}`).join(", ") || "none"}`,
    lead.kind === "audit" && "Next: run the scan in Local SEO V2, paste the report link into 'SEO Audit Report URL', then send it.",
  ].filter(Boolean) as string[];
  await soft("note_added", () => call(cfg, "POST", `/contacts/${contactId}/notes`, { body: noteLines.join("\n") }));

  // 4. One open opportunity per contact in the existing Marketing Pipeline: reuse it, never duplicate.
  let opportunityId = "";
  await soft("opportunity", async () => {
    const found = await call<{ opportunities: { id: string; status: string }[] }>(
      cfg, "GET", `/opportunities/search?location_id=${cfg.locationId}&contact_id=${contactId}&pipeline_id=${cfg.pipelineId}&status=open&limit=10`,
    );
    const open = (found.opportunities || []).find((o) => o.status === "open");
    if (open) {
      opportunityId = open.id;
      steps.push("opportunity_reused");
      return;
    }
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
  });

  // 5. Follow-up task for Max and confirmation to the lead, unless this is a repeat within 24 h.
  if (!repeat24h) {
    await soft("task_created", () =>
      call(cfg, "POST", `/contacts/${contactId}/tasks`, {
        title: lead.kind === "audit" ? `Run free Local SEO audit: ${lead.businessName}` : `Reply to website enquiry: ${lead.businessName}`,
        body: noteLines.join("\n"),
        dueDate: new Date(Date.now() + 24 * 60 * MIN).toISOString(),
        completed: false,
        assignedTo: cfg.assignTo,
      }),
    );
    await soft("confirmation_sent", () =>
      call(cfg, "POST", "/conversations/messages", {
        type: "Email",
        contactId,
        subject: lead.kind === "audit" ? "We've received your free Local SEO audit request" : "Thanks for contacting Sell More Studio",
        html: confirmationHtml(lead),
      }, "2021-04-15"),
    );
  } else {
    steps.push("repeat_within_24h: no new task or confirmation");
  }

  // 6. Instant alert to Max (always, so a returning lead is never missed). Lists any step that failed.
  await soft("max_alerted", () => sendAlert(cfg, lead, contactId, opportunityId, repeat24h, failures));

  return { contactId, status: repeat24h ? "repeat_24h" : "new", steps, failures };
}

/** Email Max straight away, through GHL, to his own contact record. */
export async function sendAlert(cfg: GhlConfig, lead: LeadInput, contactId: string | null, opportunityId: string, repeat: boolean, failures: string[]) {
  if (!cfg.alertContactId) throw new Error("GHL_ALERT_CONTACT_ID not set");
  const link = contactId ? `https://app.gohighlevel.com/v2/location/${cfg.locationId}/contacts/detail/${contactId}` : "";
  const rows: [string, string][] = [
    ["Form", lead.kind === "audit" ? "Free Local SEO Audit" : `Contact: ${INTEREST_LABEL[lead.interest] || lead.interest || "-"}`],
    ["Business", lead.businessName],
    ["Address / suburb", lead.suburb],
    ["Name", `${lead.firstName} ${lead.lastName}`.trim()],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Google Maps", lead.mapsUrl || "-"],
    ["Website", lead.website || "-"],
    ["Keyword", lead.keyword || "-"],
    ["Message", lead.message || "-"],
    ["Marketing consent", lead.marketingConsent ? "yes" : "no"],
    ["Source", lead.attribution.utm_source || lead.attribution.referrer || "direct"],
    ["Opportunity", opportunityId || "not created"],
  ];
  const warn = failures.length ? `<p style="color:#9b1c1c"><b>Some GHL steps failed, please check:</b><br>${failures.map(esc).join("<br>")}</p>` : "";
  await call(cfg, "POST", "/conversations/messages", {
    type: "Email",
    contactId: cfg.alertContactId,
    subject: `${failures.length ? "⚠ " : ""}New website lead${repeat ? " (returning)" : ""}: ${lead.businessName}`,
    html: `<div style="font-family:Arial,sans-serif;font-size:14px">${warn}<table cellpadding="6" style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="color:#5b6782">${esc(k)}</td><td><b>${esc(v)}</b></td></tr>`)
      .join("")}</table>${link ? `<p><a href="${link}">Open contact in GHL</a></p>` : ""}</div>`,
  }, "2021-04-15");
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
<p style="font-size:12px;color:#5b6782">You're receiving this email because you submitted a form on sellmorestudio.com. See our <a href="https://www.sellmorestudio.com/privacy">Privacy Policy</a>.</p>
</div>`;
}

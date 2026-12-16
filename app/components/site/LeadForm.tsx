"use client";

import { useEffect, useRef, useState } from "react";
import { BOOK_CALL_URL, whatsappLink } from "../../lib/brand";
import { getFirstTouch } from "../../lib/attribution";

type Kind = "audit" | "contact";

const INTERESTS = [
  { v: "local-seo", l: "Local SEO Automation (A$299/month)" },
  { v: "social-media", l: "Social Media Automation (A$300–600/month)" },
  { v: "ai-receptionist", l: "AI Receptionist & Automation (from A$200/month)" },
  { v: "website", l: "Website & Smart Booking System (from A$499 setup)" },
  { v: "not-sure", l: "Not sure yet, I'd like advice" },
];

export default function LeadForm({ kind, defaultInterest = "local-seo" }: { kind: Kind; defaultInterest?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const started = useRef<number>(0);

  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("interest");
    const sel = document.getElementById("interest") as HTMLSelectElement | null;
    if (want && sel && INTERESTS.some((i) => i.v === want)) sel.value = want;
  }, []);

  const onFocus = () => {
    if (!started.current) started.current = Date.now();
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    fd.forEach((v, k) => (data[k] = String(v).trim()));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, kind, marketing_consent: fd.get("marketing_consent") ? "yes" : "no", elapsed_ms: started.current ? Date.now() - started.current : 0, page: window.location.pathname, ...getFirstTouch() }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(out.message || "Something went wrong. Please try again or message us on WhatsApp.");
      setState("done");
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", { form: kind, interest: data.interest || "local-seo" });
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : String(err));
    }
  }

  if (state === "done") {
    return (
      <div className="form-ok stack" role="status">
        <h3>Thanks, we&apos;ve got it.</h3>
        {kind === "audit" ? (
          <p>We&apos;ll run your Local SEO audit and send the report to your email, usually within one business day. A confirmation email is on its way now.</p>
        ) : (
          <p>We&apos;ll get back to you within one business day. A confirmation email is on its way now.</p>
        )}
        <p>Want to talk sooner? Book a free 15-minute call with Max, or message us on WhatsApp.</p>
        <div className="btn-row">
          <a className="btn btn-primary" href={BOOK_CALL_URL} rel="noopener">Book a free 15-minute call</a>
          <a className="btn btn-ghost" href={whatsappLink()} rel="noopener">WhatsApp us</a>
        </div>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} onFocus={onFocus} noValidate={false}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="business_name">Business name</label>
          <input id="business_name" name="business_name" required autoComplete="organization" maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="suburb">Business address or suburb</label>
          <input id="suburb" name="suburb" required autoComplete="street-address" maxLength={200} placeholder="e.g. Stafford QLD 4053" />
        </div>
      </div>
      {kind === "audit" && (
        <div className="field">
          <label htmlFor="maps_url">Google Maps listing <span className="opt">(link, if you have one)</span></label>
          <input id="maps_url" name="maps_url" maxLength={500} inputMode="url" placeholder="Paste your Google Maps link, or leave blank and we'll find it" />
        </div>
      )}
      <div className="form-row">
        <div className="field">
          <label htmlFor="website">Website <span className="opt">(optional)</span></label>
          <input id="website" name="website" maxLength={200} inputMode="url" autoComplete="url" placeholder="yourbusiness.com.au" />
        </div>
        <div className="field">
          <label htmlFor="contact_name">Your name</label>
          <input id="contact_name" name="contact_name" required autoComplete="name" maxLength={100} />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={150} />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" maxLength={30} placeholder="04xx xxx xxx" />
        </div>
      </div>
      {kind === "audit" ? (
        <div className="field">
          <label htmlFor="keyword">Main service or keyword <span className="opt">(optional)</span></label>
          <input id="keyword" name="keyword" maxLength={100} placeholder="e.g. remedial massage, nail salon, electrician" />
          <span className="hint">The search you most want to be found for. We&apos;ll suggest one if you leave it blank.</span>
        </div>
      ) : (
        <>
          <div className="field">
            <label htmlFor="interest">I&apos;m interested in</label>
            <select id="interest" name="interest" defaultValue={defaultInterest}>
              {INTERESTS.map((i) => <option key={i.v} value={i.v}>{i.l}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="message">Message <span className="opt">(optional)</span></label>
            <textarea id="message" name="message" maxLength={2000} placeholder="Tell us a little about your business and what you'd like help with." />
          </div>
        </>
      )}
      <div className="hp" aria-hidden="true">
        <label htmlFor="company_site">Leave this empty</label>
        <input id="company_site" name="company_site" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="check">
        <input type="checkbox" name="marketing_consent" value="yes" />
        <span>Yes, send me occasional Local SEO tips and offers from Sell More Studio. I can unsubscribe at any time. (Optional: we&apos;ll reply to this request either way.)</span>
      </label>
      {state === "error" && <div className="form-error" role="alert">{error}</div>}
      <button className="btn btn-primary btn-lg" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : kind === "audit" ? "Get My Free Local SEO Audit" : "Send enquiry"}
      </button>
      <p className="tiny muted">We use your details to prepare your {kind === "audit" ? "audit" : "reply"} and contact you about it. We never sell your information. See our <a className="text-link" href="/privacy">Privacy Policy</a>.</p>
    </form>
  );
}

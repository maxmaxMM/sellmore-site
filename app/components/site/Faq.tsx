import JsonLd from "./JsonLd";

export type QA = { q: string; a: string[] };

/** Visible FAQ plus matching FAQPage JSON-LD. Answers are plain text so AI search tools can quote them. */
export default function Faq({ items }: { items: QA[] }) {
  return (
    <>
      <div className="faq">
        {items.map((it) => (
          <details key={it.q}>
            <summary>{it.q}</summary>
            <div className="ans">{it.a.map((p) => <p key={p}>{p}</p>)}</div>
          </details>
        ))}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a.join(" ") } })) }} />
    </>
  );
}

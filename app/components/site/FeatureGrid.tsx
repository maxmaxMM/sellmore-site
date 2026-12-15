import type { Feature } from "../../lib/brand";

export default function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <div className="feat">
      {items.map((f) => (
        <article key={f.title}>
          <h3>{f.title}</h3>
          <p>{f.body}</p>
        </article>
      ))}
    </div>
  );
}

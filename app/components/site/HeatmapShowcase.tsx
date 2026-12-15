import Image from "next/image";
import Link from "next/link";

/** Real report output, anonymised: business, map and dates hidden. Not a before/after result. */
export default function HeatmapShowcase() {
  return (
    <div className="heat-grid">
      <div className="heat-img">
        <Image src="/media/heatmap-sample-anon.jpg" alt="Sample geo-grid heatmap: 169 Google Maps search points around a Brisbane business, coloured by ranking position" width={900} height={900} sizes="(max-width: 960px) 100vw, 560px" />
        <span className="badge badge-sample">Sample data · example report</span>
      </div>
      <div className="stack-lg">
        <div className="stack">
          <span className="eyebrow">Geo-grid heatmap reports</span>
          <h2>See your Google Maps ranking street by street</h2>
          <p className="lead">Google shows different results a few streets apart. A heatmap checks your ranking from a grid of points around your business, so you can see exactly where customers find you and where a competitor gets the call instead.</p>
        </div>
        <div className="stat-row">
          <div className="stat"><b>169</b><span className="small muted">search points in this 13 × 13 grid</span></div>
          <div className="stat"><b>17</b><span className="small muted">points in Google&apos;s top 3 (sample)</span></div>
          <div className="stat"><b>1 map</b><span className="small muted">instead of one average number</span></div>
        </div>
        <div className="legend" aria-label="Legend">
          <span><i style={{ background: "#2BD96B" }} />Top 3</span>
          <span><i style={{ background: "#9CDA00" }} />4–10</span>
          <span><i style={{ background: "#FFC02E" }} />11–15</span>
          <span><i style={{ background: "#FF7A1A" }} />16–20</span>
          <span><i style={{ background: "#A00000" }} />Not in top 20</span>
        </div>
        <p className="tiny muted">Example report from a real Brisbane business, anonymised. Map blurred for privacy. Rankings are never guaranteed.</p>
        <div className="btn-row"><Link className="btn btn-primary" href="/free-seo-audit">Check my business for free</Link></div>
      </div>
    </div>
  );
}

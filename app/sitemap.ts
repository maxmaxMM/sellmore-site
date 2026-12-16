import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/brand";

const updated = new Date("2026-12-15");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["/", 1],
    ["/local-seo", 0.9],
    ["/free-seo-audit", 0.9],
    ["/social-media-automation", 0.8],
    ["/ai-receptionist-brisbane", 0.8],
    ["/website-booking-system", 0.8],
    ["/about", 0.5],
    ["/contact", 0.6],
    ["/privacy", 0.2],
  ];
  return pages.map(([p, priority]) => ({ url: SITE_URL + (p === "/" ? "/" : p), lastModified: updated, changeFrequency: "monthly", priority }));
}

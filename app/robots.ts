import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/brand";

/** Search engines and AI answer engines (ChatGPT, Claude, Perplexity, Gemini/Google) are all welcome:
 *  being quoted accurately by AI search is part of our own marketing. Only the form API is excluded. */
export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  if (!isProd) return { rules: [{ userAgent: "*", disallow: "/" }] }; // previews never get indexed
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "meta-webindexer", "meta-externalfetcher", "meta-externalagent"], allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

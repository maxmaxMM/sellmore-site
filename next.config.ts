import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/:path*", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // Short social links: one per platform, each carrying that platform's UTMs.
  async redirects() {
    return [
      // 2026-12 redesign: the old enquiry form now lives at /contact (permanent, query string kept).
      { source: "/get-started", destination: "/contact", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/pricing", destination: "/#services", permanent: true },
      { source: "/local-seo-brisbane", destination: "/local-seo", permanent: true },
      { source: "/free-audit", destination: "/free-seo-audit", permanent: true },
      { source: "/ai-receptionist", destination: "/ai-receptionist-brisbane", permanent: true },
      { source: "/fb", destination: "https://go.sellmorestudio.com/free-sample?utm_source=facebook&utm_medium=social&utm_campaign=free_sample", permanent: false },
      { source: "/ig", destination: "https://go.sellmorestudio.com/free-sample?utm_source=instagram&utm_medium=social_bio&utm_campaign=free_sample", permanent: false },
      { source: "/tt", destination: "https://go.sellmorestudio.com/free-sample?utm_source=tiktok&utm_medium=social_bio&utm_campaign=free_sample", permanent: false },
      { source: "/yt", destination: "https://go.sellmorestudio.com/free-sample?utm_source=youtube&utm_medium=video_desc&utm_campaign=free_sample", permanent: false },
    ];
  },
};

export default nextConfig;

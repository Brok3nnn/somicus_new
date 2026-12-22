import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://vitals.vercel-insights.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90],
  },
  async redirects() {
    return [
      // Previous somicus_new German routes -> German root & section anchors
      { source: "/de", destination: "/", permanent: true },
      { source: "/de/mission", destination: "/#mission", permanent: true },
      { source: "/de/workflow", destination: "/#workflow", permanent: true },
      { source: "/de/engine", destination: "/#engine", permanent: true },
      { source: "/de/security", destination: "/#security", permanent: true },
      { source: "/de/pilot", destination: "/#pilot", permanent: true },
      { source: "/de/imprint", destination: "/impressum", permanent: true },
      { source: "/de/privacy", destination: "/datenschutz", permanent: true },

      // Previous somicus_new English routes -> /en & section anchors
      { source: "/mission", destination: "/en#mission", permanent: true },
      { source: "/workflow", destination: "/en#workflow", permanent: true },
      { source: "/engine", destination: "/en#engine", permanent: true },
      { source: "/security", destination: "/en#security", permanent: true },
      { source: "/pilot", destination: "/en#pilot", permanent: true },
      { source: "/imprint", destination: "/en/imprint", permanent: true },
      { source: "/privacy", destination: "/en/privacy", permanent: true },

      // Earlier hotel-version German routes
      { source: "/de/product", destination: "/#engine", permanent: true },
      { source: "/de/how-it-works", destination: "/#workflow", permanent: true },
      { source: "/de/pricing", destination: "/#pilot", permanent: true },
      { source: "/de/about", destination: "/#mission", permanent: true },
      { source: "/de/contact", destination: "/#pilot", permanent: true },
      { source: "/de/book-a-demo", destination: "/#pilot", permanent: true },
      { source: "/de/legal/imprint", destination: "/impressum", permanent: true },
      { source: "/de/legal/privacy", destination: "/datenschutz", permanent: true },
      { source: "/de/legal/:doc*", destination: "/impressum", permanent: true },

      // Earlier hotel-version English routes
      { source: "/product", destination: "/en#engine", permanent: true },
      { source: "/how-it-works", destination: "/en#workflow", permanent: true },
      { source: "/pricing", destination: "/en#pilot", permanent: true },
      { source: "/about", destination: "/en#mission", permanent: true },
      { source: "/contact", destination: "/en#pilot", permanent: true },
      { source: "/book-a-demo", destination: "/en#pilot", permanent: true },
      { source: "/legal/imprint", destination: "/en/imprint", permanent: true },
      { source: "/legal/privacy", destination: "/en/privacy", permanent: true },
      { source: "/legal/:doc*", destination: "/en/imprint", permanent: true },

      // Earlier hotel-version additional locales (HU, CS, RO)
      { source: "/hu", destination: "/en", permanent: true },
      { source: "/hu/:path*", destination: "/en", permanent: true },
      { source: "/cs", destination: "/en", permanent: true },
      { source: "/cs/:path*", destination: "/en", permanent: true },
      { source: "/ro", destination: "/en", permanent: true },
      { source: "/ro/:path*", destination: "/en", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;

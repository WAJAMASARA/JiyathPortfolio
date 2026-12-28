import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "true";
const configuredBasePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (isStaticExport ? "/JiyathPortfolio" : "");

/**
 * Strict HTTP security headers for Node / serverless deployments (e.g. Vercel).
 * Note: GitHub Pages static export ignores Next.js `headers()` and cannot execute
 * server-side `/api/download-cv` routes. Deploy on Vercel / Node to activate both.
 */
const isDev = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://api.emailjs.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const } : {}),
  ...(configuredBasePath ? { basePath: configuredBasePath } : {}),
  poweredByHeader: false,
  images: {
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
  },
  ...(!isStaticExport
    ? {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: securityHeaders,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;

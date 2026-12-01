const isDev = process.env.NODE_ENV === "development";

/* Content-Security-Policy. Static pages can't carry per-request nonces, so
   inline scripts (Next's hydration payload) need 'unsafe-inline'. Third
   parties, each for one job:
   - Calendly: booking popup + /contact calendar (script, CSS, iframe, XHR)
   - Umami (self-hosted at stats.vectanix.com): analytics script + event API
   - Cloudflare Web Analytics: beacon injected by Cloudflare at the edge.
     Remove these two origins once it's switched off in Cloudflare.
   - YouTube (no-cookie) / Loom / Vimeo: case-study demo video iframes */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://assets.calendly.com https://stats.vectanix.com https://static.cloudflareinsights.com`,
  "style-src 'self' 'unsafe-inline' https://assets.calendly.com",
  "img-src 'self' data: blob: https://assets.calendly.com",
  "font-src 'self'",
  "connect-src 'self' https://calendly.com https://assets.calendly.com https://stats.vectanix.com https://cloudflareinsights.com",
  "frame-src https://calendly.com https://www.youtube-nocookie.com https://www.loom.com https://player.vimeo.com",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Two years; subdomains of jay.vectanix.com only. Browsers ignore it on http.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Pin the workspace root to this project. A stray lockfile in the parent dir
  // (~/package-lock.json) otherwise makes Next infer the wrong root and warn.
  turbopack: {
    root: import.meta.dirname,
  },
  // Emit a minimal self-contained server (server.js + only the deps it traces)
  // under .next/standalone, so the Docker image ships without node_modules.
  output: "standalone",
  images: {
    // Serve modern formats (AVIF first, WebP fallback) — meaningfully smaller
    // covers/portraits than the default WebP-only behavior. (E5)
    formats: ["image/avif", "image/webp"],
    // Allowlist the one quality the site uses (next/image's default). Explicit so
    // a stray high-quality request can't balloon a cover; bump the list to tune.
    qualities: [75],
  },
};

export default nextConfig;

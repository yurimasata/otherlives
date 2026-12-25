import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // www.thepurpose.id -> thepurpose.id (anche se il redirect non è impostato su Vercel)
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "www.thepurpose.id" }], destination: "https://thepurpose.id/:path*", permanent: true }];
  },
};

export default nextConfig;

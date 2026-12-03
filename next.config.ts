import type { NextConfig } from "next";

// Cabeçalhos de segurança básicos (contam em "Boas práticas" do PageSpeed).
// Uma CSP completa fica para depois: o layout tem um script inline do tema que precisaria de nonce/hash.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
    images: {
      qualities: [75, 90],
      formats: ["image/avif", "image/webp"],
    },
    experimental: {
      viewTransition: true,
    },
    poweredByHeader: false,
    async headers() {
      return [{ source: "/:path*", headers: securityHeaders }];
    },
};

export default nextConfig;

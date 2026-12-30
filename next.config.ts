import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    // AVIF first (about 30% smaller than WebP for the car photos), WebP fallback.
    formats: ["image/avif", "image/webp"],
    // Static assets change by filename, so optimised copies can be cached long.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      // Legacy vehicle rows still point at third-party image hosts, so the
      // https wildcard stays until those assets are replaced with owned
      // photography. Plain http is dropped — no reason to optimise an
      // unencrypted remote image.
      {
        protocol: "https",
        hostname: "*",
      },
      {
        protocol: "https",
        hostname: "isqxwmpengxhrtwlmbil.supabase.co",
      },
      {
        protocol: "https",
        hostname: "dynamic-media-cdn.tripadvisor.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.picknbuy24.com",
      },
      {
        protocol: "https",
        hostname: "cache1.obozrevatel.com",
      },
      {
        protocol: "https",
        hostname: "static.automarket.ro",
      },
      {
        protocol: "https",
        hostname: "www.sellanycar.com",
      },
      {
        protocol: "https",
        hostname: "www.dubicars.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // The page language for engines that read the header (Bing) and not only the page text.
        source: "/bn/:path*",
        headers: [{ key: "Content-Language", value: "bn-BD" }],
      },
      {
        // A design test page left in /public. Not for search.
        source: "/silk-test.html",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        // RFC 8288 Link headers so agents can find the API catalog and docs
        // from the homepage (RFC 9727 section 3).
        source: "/",
        headers: [
          {
            key: "Link",
            value: [
              '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
              '</openapi/blog-api.json>; rel="service-desc"; type="application/vnd.oai.openapi+json"',
              '</docs/blog-api.md>; rel="service-doc"; type="text/markdown"',
              '</openapi/public-api.json>; rel="service-desc"; type="application/vnd.oai.openapi+json"',
              '</.well-known/mcp/server-card.json>; rel="service-meta"; type="application/json"',
              '</ai-assistants>; rel="service-doc"; type="text/html"',
              '</llms.txt>; rel="describedby"; type="text/plain"',
              '</auth.md>; rel="describedby"; type="text/markdown"',
            ].join(", "),
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/fleet",
        destination: "/vehicles",
        permanent: true,
      },
      {
        source: "/cars",
        destination: "/vehicles",
        permanent: true,
      },
      // Two old car pages that are no longer in the fleet but that Google still lists.
      {
        source: "/vehicles/sedan",
        destination: "/vehicles",
        permanent: true,
      },
      {
        source: "/vehicles/micro-bus",
        destination: "/vehicles",
        permanent: true,
      },
      {
        source: "/journal",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/policies/privacy",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/policies/rental-terms",
        permanent: true,
      },
      {
        source: "/cancellation-policy",
        destination: "/policies/cancellation-policy",
        permanent: true,
      },
      {
        source: "/definitions",
        destination: "/glossary",
        permanent: true,
      },
      // Each of these answered the same search as a stronger page. One page per subject now.
      {
        source: "/services/airport-transfer",
        destination: "/airport-car-rental",
        permanent: true,
      },
      {
        source: "/services/corporate-transport",
        destination: "/corporate-car-rental",
        permanent: true,
      },
      { source: "/packages", destination: "/corporate-car-rental", permanent: true },
      { source: "/agents", destination: "/ai-assistants", permanent: true },
      {
        source: "/price-list",
        destination: "/pricing",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

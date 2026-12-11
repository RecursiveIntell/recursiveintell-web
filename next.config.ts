import type { NextConfig } from "next";
import { legacyRouteRedirects, securityHeaders } from "./app/config/routes";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/game/claw", destination: "/game/claw/index.html" }];
  },
  async redirects() {
    return [
      ...legacyRouteRedirects.map((redirect) => ({ ...redirect })),
      // Consolidate document URLs. Keep the game, private surfaces, APIs
      // and static files on their existing origins.
      {
        source: "/:path((?!game(?:/|$)|api(?:/|$)|bridge(?:/|$))[a-zA-Z0-9/-]*)",
        has: [{ type: "host", value: "www\\.recursiveintell\\.com" }],
        destination: "https://recursiveintell.com/:path",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders.map((header) => ({ ...header })),
      },
    ];
  },
};

export default nextConfig;

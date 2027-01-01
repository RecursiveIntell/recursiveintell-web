import { guidesApproved } from "./data/consulting/guides.ts";
import type { MetadataRoute } from "next";
import { commercialRoutes } from "./lib/consulting/routes.ts";

const siteUrl = "https://recursiveintell.com";
const routes = [
  "",
  "/josh",
  "/research",
  "/services",
  "/work",
  "/systems",
  "/ares",
  "/evidence",
  "/changes",
  "/workshop",
  "/work/ares-runtime-case",
  "/work/ares-approval-case",
  "/work/green-tests-still-blocked",
  "/contact",
  "/about",
  "/privacy",
  "/pro",
  "/mnemes",
  "/product",
  "/node",
  "/proof",
  "/platform",
  "/install",
  "/portfolio",
  "/doctrine",
  ...commercialRoutes.filter(
    (path) => guidesApproved || !path.startsWith("/guides"),
  ),
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.RI_PRICE_MODE === "owner-review") return [];
  return routes.map((route, index) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority:
      index === 0
        ? 1
        : ["/josh", "/services", "/work/ares-runtime-case"].includes(route)
          ? 0.9
          : 0.8,
  }));
}

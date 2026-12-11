import { services, industries } from "../../data/consulting/catalog.ts";
import { guides } from "../../data/consulting/guides.ts";
import { demos } from "../../demos/catalog.ts";
import { toolList } from "../../lib/consulting/tools.ts";

export const commercialRoutes = [
  "/pricing",
  "/pricing/how-pricing-works",
  "/pricing/support",
  "/how-we-work",
  "/contact/project",
  "/faq",
  "/data-and-ownership",
  "/locations/north-alabama",
  "/compare",
  "/compare/consulting-options",
  "/compare/custom-vs-existing",
  "/compare/local-vs-cloud",
  "/integrations",
  "/industries",
  "/demos",
  "/tools",
  "/guides",
  ...services.map(({ id }) => "/services/" + id),
  ...industries.map(({ id }) => "/industries/" + id),
  ...guides.map(({ id }) => "/guides/" + id),
  ...demos.map(({ id }) => "/demos/" + id),
  ...toolList.map(({ id }) => "/tools/" + id),
];

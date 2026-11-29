import type { MetadataRoute } from "next";
import { SITE } from "./lib/site";
import { cities, services } from "./lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...services.map((s) => `/${s.slug}`), "/about", "/contact", ...cities.map((c) => `/insurance-broker/${c.slug}`)];
  return paths.map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date() }));
}

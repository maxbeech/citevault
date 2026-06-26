import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { STYLES, SOURCE_TYPES, ALTERNATIVES, GUIDES } from "@/lib/seo/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const urls: string[] = ["/", "/styles", "/guides", "/pricing", "/about"];

  for (const s of STYLES) {
    urls.push(`/${s.id}-citation-generator`);
    if (s.editionSlug)
      urls.push(`/${s.id}-${s.editionSlug}-citation-generator`);
    for (const src of SOURCE_TYPES) {
      urls.push(`/${s.id}-citation-generator/${src.slug}`);
    }
  }
  for (const a of ALTERNATIVES) urls.push(`/${a.slug}`);
  for (const g of GUIDES) urls.push(`/how-to-cite/${g.slug}`);

  return urls.map((u) => ({
    url: `${SITE.url}${u}`,
    lastModified: now,
    changeFrequency: u === "/" ? "weekly" : "monthly",
    priority: u === "/" ? 1 : u.includes("/") && u.split("/").length > 2 ? 0.6 : 0.8,
  }));
}

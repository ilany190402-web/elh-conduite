import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { formations, home, site } from "@/config/site";
import { guides } from "@/config/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/comparateur", "/orientation", "/inscription", "/contact", "/guides", "/faq", "/mentions-legales", "/confidentialite", ...(home.simulator.text ? ["/simulateur"] : [])];
  return [...pages.map(p => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.6 })),
    ...formations.filter(f => f.published).map(f => ({ url: `${site.url}/formations/${f.slug}`, priority: 0.8 })),
    ...guides.map(g => ({ url: `${site.url}/guides/${g.slug}`, priority: 0.6 }))];
}

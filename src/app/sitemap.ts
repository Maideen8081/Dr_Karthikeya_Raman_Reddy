import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { conditions } from "@/data/conditions";
import { procedures } from "@/data/procedures";
import { guides } from "@/data/media";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1),
    page("/about", 0.9),
    page("/contact", 0.9),
    page("/conditions", 0.8),
    page("/procedures", 0.8),
    page("/patient-education", 0.7),
    page("/media", 0.6),
    ...conditions.map((c) => page(`/conditions/${c.slug}`, 0.8)),
    ...procedures.map((p) => page(`/procedures/${p.slug}`, 0.7)),
    ...guides.map((g) => page(`/patient-education/${g.slug}`, 0.6)),
    page("/privacy-policy", 0.2, "yearly"),
    page("/medical-disclaimer", 0.2, "yearly"),
  ];
}

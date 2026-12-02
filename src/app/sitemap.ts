import type { MetadataRoute } from "next";
import { config } from "@/data/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: config.site, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${config.site}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${config.site}/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${config.site}/projects/blinkit`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];
}

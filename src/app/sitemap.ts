import type { MetadataRoute } from "next";
import { site } from "@/config/site";

const routes = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/media-kit", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/collaborations", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/favorites", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/disclosure", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.lastUpdated);

  return routes.map((route) => ({
    url: `${site.siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

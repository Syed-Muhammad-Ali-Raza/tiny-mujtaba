import type { MetadataRoute } from "next";
import { caseStudies, featuredPosts, products, site } from "@/config/site";

const url = (path: string) => `${site.siteUrl}${path}`;

const routes = [
  {
    path: "",
    priority: 1,
    changeFrequency: "weekly" as const,
    images: featuredPosts.map((post) => post.image),
  },
  {
    path: "/media-kit",
    priority: 0.9,
    changeFrequency: "monthly" as const,
    images: [] as string[],
  },
  {
    path: "/collaborations",
    priority: 0.8,
    changeFrequency: "monthly" as const,
    images: caseStudies.map((study) => study.image),
  },
  {
    path: "/favorites",
    priority: 0.7,
    changeFrequency: "monthly" as const,
    images: products.map((product) => product.image),
  },
  {
    path: "/contact",
    priority: 0.8,
    changeFrequency: "yearly" as const,
    images: [] as string[],
  },
  {
    path: "/faq",
    priority: 0.7,
    changeFrequency: "monthly" as const,
    images: [] as string[],
  },
  {
    path: "/privacy",
    priority: 0.3,
    changeFrequency: "yearly" as const,
    images: [] as string[],
  },
  {
    path: "/disclosure",
    priority: 0.3,
    changeFrequency: "yearly" as const,
    images: [] as string[],
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.lastUpdated);

  return routes.map((route) => ({
    url: url(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: route.images.map(url),
  }));
}

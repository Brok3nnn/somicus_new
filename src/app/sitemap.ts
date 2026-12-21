import type { MetadataRoute } from "next";
import { pagePath, type PageId } from "@/lib/routes";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://www.somicus.com";

const PAGES: PageId[] = [
  "home",
  "mission",
  "workflow",
  "engine",
  "security",
  "pilot",
  "imprint",
  "privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.flatMap((page) => [
    {
      url: `${baseUrl}${pagePath("en", page)}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: page === "home" ? 1 : 0.8,
    },
    {
      url: `${baseUrl}${pagePath("de", page)}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: page === "home" ? 1 : 0.8,
    },
  ]);
}

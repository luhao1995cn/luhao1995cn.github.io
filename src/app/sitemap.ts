import type { MetadataRoute } from "next";
import { insights } from "@/data/insights";
import { researchCases } from "@/data/research-cases";
import { siteConfig } from "@/data/site";
import { locales } from "@/i18n/locale";
import { absoluteUrl, alternateUrls } from "@/lib/metadata";

export const dynamic = "force-static";

const staticRoutes = ["/", "/about/", "/research/", "/publications/", "/experience/", "/insights/", "/cv/", "/contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...staticRoutes.map(path => ({
      path, date: siteConfig.lastUpdated,
      priority: path === "/" ? 1 : ["/research/", "/publications/"].includes(path) ? 0.9 : 0.7
    })),
    ...researchCases.map(study => ({ path: `/research/${study.slug}/`, date: siteConfig.lastUpdated, priority: 0.85 })),
    ...insights.map(post => ({ path: `/insights/${post.slug}/`, date: post.date, priority: 0.65 }))
  ];

  return routes.flatMap(({ path, date, priority }) => locales.map(locale => ({
    url: absoluteUrl(locale, path),
    alternates: { languages: alternateUrls(path) },
    lastModified: new Date(date),
    changeFrequency: path === "/" ? "monthly" as const : "yearly" as const,
    priority
  })));
}

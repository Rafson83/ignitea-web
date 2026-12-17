import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import { BLOG_ARTICLES } from "@/data/blog";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { buildLanguageAlternates, getAbsoluteUrl, getLocalizedPath } from "@/lib/seo";
import { IS_UNDER_CONSTRUCTION } from "@/lib/site-config";

const STATIC_ROUTES: Array<{
  subPath: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
}> = [
  { subPath: "", changeFrequency: "weekly", priority: 1.0 },
  { subPath: "/portfolio", changeFrequency: "weekly", priority: 0.9 },
  { subPath: "/blog", changeFrequency: "weekly", priority: 0.9 },
  { subPath: "/advisor", changeFrequency: "monthly", priority: 0.9 },
  { subPath: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { subPath: "/legal", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_UNDER_CONSTRUCTION) {
    return [];
  }
  const buildDate = new Date("2026-12-17");
  const entries: MetadataRoute.Sitemap = [];

  // Static pages across all 4 locales
  for (const route of STATIC_ROUTES) {
    const languages = buildLanguageAlternates(route.subPath);
    for (const locale of LOCALES) {
      entries.push({
        url: getAbsoluteUrl(getLocalizedPath(locale, route.subPath)),
        lastModified: buildDate,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages },
      });
    }
  }

  // Portfolio case studies across all 4 locales
  for (const item of PORTFOLIO_ITEMS) {
    const subPath = `/portfolio/${item.slug}`;
    const languages = buildLanguageAlternates(subPath);
    const lastModified = new Date(`${item.year}-06-01`);
    for (const locale of LOCALES) {
      entries.push({
        url: getAbsoluteUrl(getLocalizedPath(locale, subPath)),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages },
      });
    }
  }

  // Blog articles across all 4 locales
  for (const article of BLOG_ARTICLES) {
    const subPath = `/blog/${article.slug}`;
    const languages = buildLanguageAlternates(subPath);
    const lastModified = new Date(article.publishedAt);
    for (const locale of LOCALES) {
      entries.push({
        url: getAbsoluteUrl(getLocalizedPath(locale, subPath)),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages },
      });
    }
  }

  return entries;
}

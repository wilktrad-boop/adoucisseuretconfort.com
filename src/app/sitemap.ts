import { getAllArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

// Date de la dernière refonte des pages fixes : à changer quand leur contenu change.
const PAGES_UPDATED = "2026-12-04";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const lastArticle = articles[0]?.updated ?? PAGES_UPDATED;

  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: lastArticle, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: lastArticle, changeFrequency: "weekly", priority: 0.8 },
    ...["/diagnostic", "/services", "/zone-intervention", "/faq", "/devis"].map((p) => ({
      url: `${SITE_URL}${p}`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...["/a-propos", "/contact"].map((p) => ({
      url: `${SITE_URL}${p}`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/blog/${article.slug}`,
    lastModified: article.updated,
    changeFrequency: "monthly",
    priority: 0.7,
    images: article.image ? [`${SITE_URL}${article.image}`] : undefined,
  }));

  return [...pages, ...articleEntries];
}

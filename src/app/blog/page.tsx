import { getAllArticles, getAllCategories } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Tous nos articles",
  description:
    "Retrouvez tous nos articles sur les adoucisseurs d'eau, la plomberie, le chauffage et le confort de la maison.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const params = await searchParams;
  const cat = params.cat;
  const allArticles = getAllArticles();
  const categories = getAllCategories();
  const articles = cat
    ? allArticles.filter((a) => a.category === cat)
    : allArticles;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Blog</h1>
      <p className="text-gray-600 mb-8">
        {cat
          ? `Articles dans la catégorie : ${cat}`
          : "Tous nos articles sur le traitement de l'eau et le confort maison"}
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/blog"
          className={`text-sm px-3 py-1 rounded-full border ${
            !cat
              ? "bg-blue-700 text-white border-blue-700"
              : "text-gray-600 border-gray-300 hover:border-blue-700"
          }`}
        >
          Tous
        </Link>
        {categories.map((c) => (
          <Link
            key={c}
            href={`/blog?cat=${c}`}
            className={`text-sm px-3 py-1 rounded-full border ${
              cat === c
                ? "bg-blue-700 text-white border-blue-700"
                : "text-gray-600 border-gray-300 hover:border-blue-700"
            }`}
          >
            {c}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <ArticleCard key={article.slug} {...article} />
        ))}
      </div>
    </div>
  );
}

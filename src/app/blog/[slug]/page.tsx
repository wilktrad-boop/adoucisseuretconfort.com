import { getAllArticles, getArticleBySlug, getRelatedArticles } from "@/lib/articles";
import { countWords, markdownToHtml } from "@/lib/markdown";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import ArticleCard from "@/components/ArticleCard";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url: `/blog/${article.slug}`,
      publishedTime: article.date,
      modifiedTime: article.updated,
      images: article.image ? [{ url: article.image }] : undefined,
    },
  };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const { html, toc } = markdownToHtml(article.content);
  const showToc = toc.length >= 4 && countWords(article.content) > 800;
  const related = getRelatedArticles(article);
  const wasUpdated = article.updated !== article.date;
  const url = `${SITE_URL}/blog/${article.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.date,
      dateModified: article.updated,
      mainEntityOfPage: url,
      image: article.image ? `${SITE_URL}${article.image}` : undefined,
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ];

  return (
    <>
      <article className="max-w-3xl mx-auto px-4 py-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <nav className="mb-6 text-sm text-gray-500" aria-label="Fil d'Ariane">
          <Link href="/" className="hover:underline">
            Accueil
          </Link>{" "}
          /{" "}
          <Link href="/blog" className="hover:underline">
            Blog
          </Link>{" "}
          /{" "}
          <Link href={`/blog?cat=${article.category}`} className="hover:underline">
            {article.category}
          </Link>
        </nav>
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            {article.title}
          </h1>
          <p className="text-lg text-gray-600 mt-3">{article.description}</p>
          <p className="text-sm text-gray-500 mt-4">
            {wasUpdated ? (
              <>
                Mis à jour le <time dateTime={article.updated}>{formatDate(article.updated)}</time>
                {" · "}publié le <time dateTime={article.date}>{formatDate(article.date)}</time>
              </>
            ) : (
              <>
                Publié le <time dateTime={article.date}>{formatDate(article.date)}</time>
              </>
            )}
          </p>
        </header>

        {article.image && (
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8 bg-water-50">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        {showToc && (
          <nav className="mb-10 rounded-2xl border border-water-100 bg-water-50/60 p-5" aria-label="Sommaire">
            <p className="font-bold text-water-900 mb-3">Sommaire</p>
            <ol className="space-y-1.5 text-sm list-decimal pl-5 text-water-800">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:underline">
                    {item.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: html }} />

        <aside className="mt-12 rounded-2xl bg-water-900 text-white p-6 md:p-8">
          <p className="text-xl font-bold mb-2">Votre eau est-elle trop calcaire ?</p>
          <p className="text-water-100 mb-5">
            Le diagnostic indique la dureté probable de l&apos;eau de votre commune et le type
            d&apos;adoucisseur adapté à votre foyer, avec un budget indicatif.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/diagnostic"
              className="inline-flex justify-center bg-white text-water-900 font-bold px-6 py-3 rounded-xl hover:bg-water-50"
            >
              Faire le diagnostic
            </Link>
            <Link
              href="/devis"
              className="inline-flex justify-center border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10"
            >
              Décrire mon projet
            </Link>
          </div>
        </aside>
      </article>

      {related.length > 0 && (
        <section className="bg-gray-50 py-12">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">À lire aussi</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((a) => (
                <ArticleCard key={a.slug} {...a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

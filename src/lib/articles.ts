import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDirectory = path.join(process.cwd(), "content");

export interface Article {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Date de dernière mise à jour (frontmatter `updated`), sinon date de publication. */
  updated: string;
  category: string;
  image?: string;
  keywords: string[];
  content: string;
}

/** Image déclarée dans le frontmatter, seulement si le fichier existe dans public/. */
function existingImage(image: unknown): string | undefined {
  if (typeof image !== "string" || !image.startsWith("/")) return undefined;
  return fs.existsSync(path.join(process.cwd(), "public", image)) ? image : undefined;
}

function readArticle(slug: string): Article {
  const fileContent = fs.readFileSync(path.join(contentDirectory, `${slug}.md`), "utf-8");
  const { data, content } = matter(fileContent);
  const date = data.date || "";
  return {
    slug,
    title: data.title || "",
    description: data.description || "",
    date,
    updated: data.updated || date,
    category: data.category || "",
    image: existingImage(data.image),
    keywords: data.keywords || [],
    content,
  };
}

export function getAllArticles(): Article[] {
  return fs
    .readdirSync(contentDirectory)
    .filter((f) => f.endsWith(".md"))
    .map((f) => readArticle(f.replace(/\.md$/, "")))
    .sort((a, b) => new Date(b.updated).getTime() - new Date(a.updated).getTime());
}

export function getArticleBySlug(slug: string): Article | undefined {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
  if (!fs.existsSync(path.join(contentDirectory, `${slug}.md`))) return undefined;
  return readArticle(slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return getAllArticles().filter((a) => a.category === category);
}

export function getAllCategories(): string[] {
  return [...new Set(getAllArticles().map((a) => a.category))];
}

/**
 * Articles liés : d'abord ceux que l'article cite dans son texte, puis ceux de la même
 * catégorie qui partagent le plus de mots-clés.
 */
export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const others = getAllArticles().filter((a) => a.slug !== article.slug);
  const words = new Set(article.keywords.flatMap((k) => k.toLowerCase().split(/\s+/)));
  const score = (a: Article) => {
    let s = a.category === article.category ? 2 : 0;
    for (const k of a.keywords) for (const w of k.toLowerCase().split(/\s+/)) if (w.length > 3 && words.has(w)) s++;
    if (article.content.includes(`/blog/${a.slug}`)) s -= 5; // déjà lié dans le texte : on varie
    return s;
  };
  return others.sort((a, b) => score(b) - score(a)).slice(0, limit);
}

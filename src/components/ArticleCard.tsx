import Link from "next/link";
import Image from "next/image";

interface ArticleCardProps {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  image?: string;
}

const categoryColors: Record<string, string> = {
  adoucisseur: "bg-water-100 text-water-800",
  plomberie: "bg-blue-100 text-blue-800",
  chauffage: "bg-orange-100 text-orange-800",
  maison: "bg-earth-100 text-earth-800",
};

export default function ArticleCard({
  slug,
  title,
  description,
  date,
  updated,
  category,
  image,
}: ArticleCardProps) {
  const colorClass = categoryColors[category] || "bg-gray-100 text-gray-800";

  return (
    <article className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:shadow-water-100/50 transition-all duration-300 hover:-translate-y-1">
      {image && (
        <div className="relative h-48 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}
      {!image && (
        <div className="h-3 bg-gradient-to-r from-water-400 to-water-600 group-hover:from-water-500 group-hover:to-water-700 transition-colors" />
      )}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colorClass}`}>
            {category}
          </span>
          <time className="text-xs text-gray-400 font-medium">
            {new Date(updated || date).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </time>
        </div>
        <h2 className="text-lg font-bold text-gray-900 mb-2 leading-snug group-hover:text-water-700 transition-colors">
          <Link href={`/blog/${slug}`}>{title}</Link>
        </h2>
        <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed">
          {description}
        </p>
        <Link
          href={`/blog/${slug}`}
          className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-water-600 hover:text-water-800 transition-colors"
        >
          Lire l&apos;article
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-0.5 transition-transform">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

import Link from "next/link";
import { getAllArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-water-500">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" fill="currentColor" opacity="0.15" />
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
    ),
    title: "Adoucisseurs d'eau",
    desc: "Guides complets, comparatifs et conseils pour choisir et entretenir votre adoucisseur.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-water-500">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" fill="currentColor" opacity="0.15" />
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: "Confort maison",
    desc: "Chauffage, plomberie, r\u00e9novation : tout pour un habitat sain et confortable.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-water-500">
        <circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.15" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Conseils pratiques",
    desc: "\u00c9conomies d'\u00e9nergie, entretien, qualit\u00e9 de l'eau : des astuces au quotidien.",
  },
];

export default function Home() {
  const articles = getAllArticles().slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 40%, #0284c7 70%, #0ea5e9 100%)" }}
      >
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        <div className="max-w-6xl mx-auto px-4 pt-20 pb-28 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" /></svg>
              Votre expert eau &amp; habitat
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
              Une eau douce,{" "}
              <span className="text-water-200">un habitat sain</span>
            </h1>
            <p className="text-lg md:text-xl text-water-100 max-w-2xl mx-auto mb-10 leading-relaxed">
              Guides pratiques, comparatifs et conseils d&apos;experts pour traiter
              le calcaire, choisir votre adoucisseur et am&eacute;liorer le confort
              de votre maison.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center bg-white text-water-800 px-8 py-3.5 rounded-xl hover:bg-water-50 transition-colors font-bold text-sm shadow-lg shadow-water-900/20"
              >
                D&eacute;couvrir nos guides
              </Link>
              <Link
                href="/blog?cat=adoucisseur"
                className="inline-flex items-center justify-center bg-water-800/30 backdrop-blur-sm text-white border border-white/20 px-8 py-3.5 rounded-xl hover:bg-water-800/50 transition-colors font-bold text-sm"
              >
                Adoucisseurs d&apos;eau
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="bg-water-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Articles */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
              Derniers articles
            </h2>
            <p className="text-gray-500 mt-1">
              Nos guides les plus r&eacute;cents pour votre confort
            </p>
          </div>
          <Link
            href="/blog"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-water-600 hover:text-water-800 transition-colors"
          >
            Tout voir
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.slug} {...article} />
          ))}
        </div>
        <div className="text-center mt-10 sm:hidden">
          <Link
            href="/blog"
            className="text-water-600 hover:text-water-800 font-semibold text-sm"
          >
            Voir tous les articles &rarr;
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-water-50 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-water-900 mb-4 tracking-tight">
            Besoin de conseils personnalis&eacute;s ?
          </h2>
          <p className="text-water-700 mb-8 max-w-xl mx-auto">
            Que vous cherchiez un adoucisseur pour votre maison ou des conseils
            pour am&eacute;liorer votre confort, nous sommes l&agrave; pour vous guider.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-water-700 text-white px-8 py-3.5 rounded-xl hover:bg-water-800 transition-colors font-bold text-sm shadow-lg shadow-water-700/20"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </>
  );
}

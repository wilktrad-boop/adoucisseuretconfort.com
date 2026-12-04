import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Vos projets eau et confort : nos guides par besoin",
  description:
    "Installation ou entretien d'adoucisseur, analyse de l'eau, chauffe-eau, économies d'énergie, plomberie : ce qu'il faut savoir avant de demander un devis.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    title: "Installation d'adoucisseur",
    desc: "Dimensionnement, emplacement, clapet anti-retour, by-pass : les points à vérifier avant la pose et le budget à prévoir.",
    href: "/blog/adoucisseur-d-eau-maison-guide-complet",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-water-500">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" fill="currentColor" opacity="0.15" />
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M12 14v-4M10 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Entretien & maintenance",
    desc: "Sel, désinfection de la résine, réglage de la dureté résiduelle : l'entretien courant et ce que couvre un contrat annuel.",
    href: "/blog/entretenir-son-adoucisseur-d-eau",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-water-500">
        <path d="M12 20h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" fill="currentColor" opacity="0.15" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    title: "Diagnostic qualité d'eau",
    desc: "Résultats officiels de votre commune, bandelettes, laboratoire agréé : comment connaître la dureté et la qualité de votre eau.",
    href: "/blog/analyse-eau-robinet",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-water-500">
        <circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.15" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Installation chauffe-eau",
    desc: "Électrique, thermodynamique ou gaz : choisir le bon type et la bonne capacité, et protéger la cuve du calcaire.",
    href: "/blog/choisir-chauffe-eau-maison",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-water-500">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" opacity="0.15" />
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    title: "Conseil & audit énergétique",
    desc: "Isolation, chauffage, ventilation : par où commencer une rénovation et quelles aides demander.",
    href: "/blog/renovation-maison-par-ou-commencer",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-water-500">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" fill="currentColor" opacity="0.15" />
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Dépannage plomberie",
    desc: "Fuite, pression trop faible ou trop forte, mitigeur qui goutte : diagnostiquer le problème et savoir quand appeler un plombier.",
    href: "/blog/fuite-eau-maison-detection",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-water-500">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="currentColor" opacity="0.15" />
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
];

const atouts = [
  {
    title: "Un guide indépendant",
    desc: "Nous ne vendons pas d'appareil : nos guides comparent les solutions et donnent des fourchettes de prix constatées.",
  },
  {
    title: "Des conseils gratuits",
    desc: "Décrivez votre projet dans le formulaire : nous vous répondons par email, sans frais ni engagement.",
  },
  {
    title: "Des contenus mis à jour",
    desc: "Prix, réglementation et aides sont vérifiés et datés : chaque article indique sa date de mise à jour.",
  },
];

export default function ServicesPage() {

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
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
              Par besoin
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
              Votre projet,{" "}
              <span className="text-water-200">étape par étape</span>
            </h1>
            <p className="text-lg md:text-xl text-water-100 max-w-2xl mx-auto mb-10 leading-relaxed">
              Adoucisseur, chauffe-eau, plomberie, rénovation : ce qu&apos;il faut savoir
              avant de demander des devis à des professionnels.
            </p>
            <Link
              href="/devis"
              className="inline-flex items-center justify-center bg-white text-water-800 px-8 py-3.5 rounded-xl hover:bg-water-50 transition-colors font-bold text-sm shadow-lg shadow-water-900/20"
            >
              Décrire mon projet
            </Link>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="max-w-6xl mx-auto px-4 -mt-10 relative z-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group block bg-white rounded-2xl p-6 shadow-lg shadow-gray-100 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="bg-water-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                {s.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-2 group-hover:text-water-700">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              <span className="inline-block mt-3 text-sm font-semibold text-water-700">Lire le guide &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="bg-water-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-water-900 tracking-tight mb-3">
              Pourquoi nous lire ?
            </h2>
            <p className="text-water-700 max-w-xl mx-auto">
              Des informations claires pour décider en connaissance de cause.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {atouts.map((a) => (
              <div key={a.title} className="text-center">
                <div className="w-12 h-12 bg-water-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-water-700">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-bold text-water-900 mb-2">{a.title}</h3>
                <p className="text-sm text-water-700 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Un projet en tête ?
          </h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Décrivez-le en quelques minutes : nous vous répondons par email avec des
            conseils adaptés à votre logement.
          </p>
          <Link
            href="/devis"
            className="inline-flex items-center justify-center bg-water-700 text-white px-8 py-3.5 rounded-xl hover:bg-water-800 transition-colors font-bold text-sm shadow-lg shadow-water-700/20"
          >
            Décrire mon projet
          </Link>
        </div>
      </section>
    </>
  );
}

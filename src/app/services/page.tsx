import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { generateImage } from "@/lib/replicate";

export const metadata: Metadata = {
  title: "Nos Services",
  description:
    "Installation d'adoucisseurs d'eau, entretien, diagnostic de qualité d'eau, plomberie et chauffage. Découvrez toutes nos prestations pour votre confort à domicile.",
};

export const revalidate = 86400;
export const dynamic = "force-dynamic";

const services = [
  {
    title: "Installation d'adoucisseur",
    desc: "Pose et mise en service de votre adoucisseur d'eau par un technicien qualifié. Nous sélectionnons la solution adaptée à votre logement et à la dureté de votre eau.",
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
    desc: "Contrat d'entretien annuel, remplacement du sel, vérification des réglages et nettoyage de votre adoucisseur pour garantir des performances optimales.",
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
    desc: "Analyse complète de la dureté et de la qualité de votre eau. Rapport détaillé avec recommandations pour protéger vos installations et améliorer votre quotidien.",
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
    desc: "Remplacement ou première installation de chauffe-eau thermodynamique, électrique ou à gaz. Conseil sur les économies d'énergie et les aides disponibles.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-water-500">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" opacity="0.15" />
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    title: "Conseil & audit énergétique",
    desc: "Audit de votre consommation d'eau et d'énergie, préconisations personnalisées pour réduire vos factures et améliorer le confort de votre foyer.",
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
    desc: "Intervention rapide pour fuites, robinetterie défectueuse, canalisations bouchées ou tout autre problème de plomberie. Disponible sur toute la région.",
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
    title: "Techniciens certifiés",
    desc: "Tous nos intervenants sont formés et certifiés pour les installations de traitement d'eau et de plomberie.",
  },
  {
    title: "Devis gratuit & sans engagement",
    desc: "Nous établissons un devis détaillé et transparent avant chaque intervention, sans frais ni obligation.",
  },
  {
    title: "Garantie pièces & main d'œuvre",
    desc: "Toutes nos installations sont garanties. Nous assurons le suivi et le SAV sur le long terme.",
  },
];

export default async function ServicesPage() {
  const heroImageUrl = await generateImage(
    "professional water softener installation technician working in a modern bright French kitchen, blue and white tones, photorealistic, high quality"
  );

  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 40%, #0284c7 70%, #0ea5e9 100%)" }}
      >
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        {heroImageUrl && (
          <div className="absolute inset-0">
            <Image
              src={heroImageUrl}
              alt="Technicien installation adoucisseur"
              fill
              className="object-cover opacity-20"
              priority
            />
          </div>
        )}
        <div className="max-w-6xl mx-auto px-4 pt-20 pb-28 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
              Nos prestations
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
              Des services{" "}
              <span className="text-water-200">sur mesure</span>
            </h1>
            <p className="text-lg md:text-xl text-water-100 max-w-2xl mx-auto mb-10 leading-relaxed">
              De l&apos;installation à l&apos;entretien, nous accompagnons chaque étape
              pour vous garantir une eau de qualité et un habitat confortable.
            </p>
            <Link
              href="/devis"
              className="inline-flex items-center justify-center bg-white text-water-800 px-8 py-3.5 rounded-xl hover:bg-water-50 transition-colors font-bold text-sm shadow-lg shadow-water-900/20"
            >
              Demander un devis gratuit
            </Link>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="max-w-6xl mx-auto px-4 -mt-10 relative z-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="bg-water-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                {s.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="bg-water-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-water-900 tracking-tight mb-3">
              Pourquoi nous choisir ?
            </h2>
            <p className="text-water-700 max-w-xl mx-auto">
              Notre priorité : votre satisfaction et la qualité de chaque intervention.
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
            Prêt à améliorer votre confort ?
          </h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Obtenez un devis personnalisé et gratuit en quelques minutes. Nos experts
            vous répondent sous 24h.
          </p>
          <Link
            href="/devis"
            className="inline-flex items-center justify-center bg-water-700 text-white px-8 py-3.5 rounded-xl hover:bg-water-800 transition-colors font-bold text-sm shadow-lg shadow-water-700/20"
          >
            Demander un devis gratuit
          </Link>
        </div>
      </section>
    </>
  );
}

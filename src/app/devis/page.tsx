import type { Metadata } from "next";
import Image from "next/image";
import { generateImage } from "@/lib/replicate";
import DevisForm from "@/components/DevisForm";

export const metadata: Metadata = {
  title: "Devis gratuit",
  description:
    "Demandez un devis gratuit et sans engagement pour l'installation d'un adoucisseur, un entretien ou tout autre service. Réponse sous 24h.",
};

export const revalidate = 86400;
export const dynamic = "force-dynamic";

export default async function DevisPage() {
  const heroImageUrl = await generateImage(
    "modern bright French family home kitchen, clean water drops on glass, warm and welcoming atmosphere, blue tones, photorealistic high quality"
  );

  return (
    <>
      {/* Hero compact */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%)" }}
      >
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        {heroImageUrl && (
          <div className="absolute inset-0">
            <Image
              src={heroImageUrl}
              alt="Confort maison eau douce"
              fill
              className="object-cover opacity-15"
              priority
            />
          </div>
        )}
        <div className="max-w-4xl mx-auto px-4 pt-14 pb-20 relative text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" />
            </svg>
            Devis gratuit
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Demandez votre{" "}
            <span className="text-water-200">devis en ligne</span>
          </h1>
          <p className="text-water-100 text-lg max-w-xl mx-auto">
            Remplissez le formulaire ci-dessous. Nous vous répondons sous 24h,
            gratuitement et sans engagement.
          </p>
        </div>
      </section>

      {/* Formulaire */}
      <section className="max-w-2xl mx-auto px-4 -mt-8 relative z-10 pb-20">
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-100 border border-gray-100 p-6 md:p-10">
          <DevisForm />
        </div>

        {/* Réassurance */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[
            { icon: "🔒", label: "Données sécurisées" },
            { icon: "⚡", label: "Réponse sous 24h" },
            { icon: "✅", label: "Sans engagement" },
          ].map((r) => (
            <div key={r.label} className="bg-water-50 rounded-xl p-4">
              <div className="text-2xl mb-1">{r.icon}</div>
              <p className="text-xs font-medium text-water-800">{r.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import DiagnosticTool from "@/components/DiagnosticTool";

export const metadata: Metadata = {
  title: "Diagnostic gratuit : quel adoucisseur pour vous ?",
  description:
    "Obtenez en 2 minutes une recommandation personnalisée d'adoucisseur d'eau selon votre code postal, votre foyer et les symptômes observés. 100 % gratuit et sans engagement.",
  alternates: { canonical: "/diagnostic" },
};

export default function DiagnosticPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%)" }}
      >
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        <div className="max-w-4xl mx-auto px-4 pt-14 pb-20 relative text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Diagnostic en 2 minutes
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Quel adoucisseur{" "}
            <span className="text-water-200">est fait pour vous ?</span>
          </h1>
          <p className="text-water-100 text-lg max-w-xl mx-auto">
            Répondez à 4 questions simples et obtenez une recommandation personnalisée
            basée sur votre localisation et vos besoins.
          </p>
        </div>
      </section>

      {/* Outil */}
      <section className="max-w-2xl mx-auto px-4 -mt-8 relative z-10 pb-12">
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-100 border border-gray-100 p-6 md:p-10">
          <DiagnosticTool />
        </div>

        {/* Trust */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[
            { icon: "🎯", label: "Recommandation ciblée" },
            { icon: "⏱️", label: "2 minutes chrono" },
            { icon: "🔒", label: "100 % gratuit" },
          ].map((r) => (
            <div key={r.label} className="bg-water-50 rounded-xl p-4">
              <div className="text-2xl mb-1">{r.icon}</div>
              <p className="text-xs font-medium text-water-800">{r.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Explication */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8 tracking-tight text-center">
            Comment fonctionne le diagnostic ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "1",
                title: "Votre localisation",
                desc: "Nous estimons la dureté de l'eau dans votre département à partir de votre code postal.",
              },
              {
                num: "2",
                title: "Votre foyer",
                desc: "Type de logement, nombre de personnes, symptômes : chaque critère affine la recommandation.",
              },
              {
                num: "3",
                title: "Votre solution",
                desc: "Vous obtenez une préconisation avec capacité, budget indicatif et étapes pour continuer.",
              },
            ].map((s) => (
              <div key={s.num} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-10 h-10 bg-water-600 text-white rounded-full flex items-center justify-center font-extrabold mb-4">
                  {s.num}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

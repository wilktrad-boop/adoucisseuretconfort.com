import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dureté de l'eau : Drôme, Ardèche, Isère, Vaucluse",
  description:
    "Dureté de l'eau commune par commune en Drôme, Ardèche, Isère et Vaucluse : niveaux indicatifs, lecture des degrés français et quand envisager un adoucisseur.",
  alternates: { canonical: "/zone-intervention" },
};

type City = {
  name: string;
  postal: string;
  hardness: number;
};

type Department = {
  code: string;
  name: string;
  color: string;
  avgHardness: number;
  description: string;
  cities: City[];
};

const departments: Department[] = [
  {
    code: "26",
    name: "Drôme",
    color: "from-water-600 to-water-800",
    avgHardness: 35,
    description:
      "L'eau de la Drôme figure parmi les plus calcaires de France, particulièrement dans la vallée du Rhône. Un adoucisseur y est souvent indispensable.",
    cities: [
      { name: "Valence", postal: "26000", hardness: 38 },
      { name: "Montélimar", postal: "26200", hardness: 36 },
      { name: "Romans-sur-Isère", postal: "26100", hardness: 34 },
      { name: "Bourg-de-Péage", postal: "26300", hardness: 33 },
      { name: "Nyons", postal: "26110", hardness: 32 },
      { name: "Crest", postal: "26400", hardness: 30 },
      { name: "Pierrelatte", postal: "26700", hardness: 37 },
      { name: "Die", postal: "26150", hardness: 28 },
    ],
  },
  {
    code: "07",
    name: "Ardèche",
    color: "from-water-500 to-water-700",
    avgHardness: 22,
    description:
      "Plus variable selon les secteurs, la dureté y est modérée à élevée. Les zones proches du Rhône (Tournon, Le Pouzin) présentent une eau plus dure.",
    cities: [
      { name: "Privas", postal: "07000", hardness: 24 },
      { name: "Aubenas", postal: "07200", hardness: 20 },
      { name: "Annonay", postal: "07100", hardness: 18 },
      { name: "Tournon-sur-Rhône", postal: "07300", hardness: 29 },
      { name: "Guilherand-Granges", postal: "07500", hardness: 30 },
      { name: "Le Pouzin", postal: "07250", hardness: 28 },
    ],
  },
  {
    code: "38",
    name: "Isère",
    color: "from-water-500 to-water-700",
    avgHardness: 25,
    description:
      "L'eau y est moyennement à fortement calcaire. Les villes de la plaine (Grenoble, Bourgoin) présentent souvent des taux supérieurs à 25°f.",
    cities: [
      { name: "Grenoble", postal: "38000", hardness: 18 },
      { name: "Vienne", postal: "38200", hardness: 28 },
      { name: "Bourgoin-Jallieu", postal: "38300", hardness: 32 },
      { name: "Voiron", postal: "38500", hardness: 24 },
      { name: "La Tour-du-Pin", postal: "38110", hardness: 30 },
    ],
  },
  {
    code: "84",
    name: "Vaucluse",
    color: "from-water-600 to-water-800",
    avgHardness: 34,
    description:
      "Territoire à l'eau très calcaire, notamment dans la plaine d'Avignon. Un adoucisseur est fortement recommandé pour protéger les installations.",
    cities: [
      { name: "Avignon", postal: "84000", hardness: 36 },
      { name: "Orange", postal: "84100", hardness: 34 },
      { name: "Carpentras", postal: "84200", hardness: 35 },
      { name: "Cavaillon", postal: "84300", hardness: 33 },
    ],
  },
];

function hardnessLabel(th: number): { label: string; color: string } {
  if (th < 15) return { label: "Douce", color: "text-green-600 bg-green-50" };
  if (th < 25) return { label: "Modérée", color: "text-amber-600 bg-amber-50" };
  if (th < 35) return { label: "Dure", color: "text-orange-600 bg-orange-50" };
  return { label: "Très dure", color: "text-red-600 bg-red-50" };
}

export default function ZoneInterventionPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 40%, #0284c7 70%, #0ea5e9 100%)" }}
      >
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        <div className="max-w-6xl mx-auto px-4 pt-16 pb-24 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
              Vallée du Rhône
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
              La dureté de l&apos;eau{" "}
              <span className="text-water-200">dans la vallée du Rhône</span>
            </h1>
            <p className="text-lg md:text-xl text-water-100 max-w-2xl mx-auto mb-10 leading-relaxed">
              Drôme, Ardèche, Isère, Vaucluse : repérez le niveau de calcaire
              de votre commune et voyez si un adoucisseur se justifie.
            </p>
            <Link
              href="/diagnostic"
              className="inline-flex items-center justify-center bg-white text-water-800 px-8 py-3.5 rounded-xl hover:bg-water-50 transition-colors font-bold text-sm shadow-lg shadow-water-900/20"
            >
              Faire le diagnostic de mon eau
            </Link>
          </div>
        </div>
      </section>

      {/* Stats rapides */}
      <section className="max-w-6xl mx-auto px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "4", label: "Départements" },
            { value: "23", label: "Communes repères" },
            { value: "15 °f", label: "Seuil d'une eau calcaire" },
            { value: "25 °f", label: "Adoucisseur conseillé au-delà" },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white rounded-2xl p-5 text-center shadow-lg shadow-gray-100 border border-gray-100"
            >
              <div className="text-2xl md:text-3xl font-extrabold text-water-700">{s.value}</div>
              <div className="text-xs md:text-sm text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Départements */}
      <section className="max-w-6xl mx-auto px-4 py-16 space-y-12">
        {departments.map((dept) => (
          <div key={dept.code} className="bg-white rounded-2xl shadow-lg shadow-gray-100 border border-gray-100 overflow-hidden">
            {/* En-tête département */}
            <div className={`bg-gradient-to-r ${dept.color} p-6 md:p-8 text-white`}>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="text-white/70 text-sm font-mono mb-1">Département {dept.code}</div>
                  <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">{dept.name}</h2>
                </div>
                <div className="text-right">
                  <div className="text-white/70 text-xs uppercase tracking-wider">Dureté moyenne</div>
                  <div className="text-3xl md:text-4xl font-extrabold">{dept.avgHardness}°f</div>
                </div>
              </div>
              <p className="text-white/90 mt-4 text-sm md:text-base leading-relaxed max-w-3xl">
                {dept.description}
              </p>
            </div>

            {/* Liste des villes */}
            <div className="p-6 md:p-8">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">
                Dureté indicative par commune
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {dept.cities.map((city) => {
                  const h = hardnessLabel(city.hardness);
                  return (
                    <div
                      key={city.postal}
                      className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-water-200 hover:bg-water-50/50 transition-colors"
                    >
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{city.name}</div>
                        <div className="text-xs text-gray-400 font-mono">{city.postal}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-water-700 text-sm">{city.hardness}°f</div>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${h.color}`}>
                          {h.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}

        {/* Votre ville n'est pas listée */}
        <div className="bg-water-50 rounded-2xl p-6 md:p-8 text-center border border-water-100">
          <h3 className="text-xl font-bold text-water-900 mb-2">
            Votre commune n&apos;apparaît pas dans la liste ?
          </h3>
          <p className="text-water-700 mb-5 max-w-xl mx-auto">
            Les valeurs ci-dessus sont indicatives et varient selon le réseau. Le chiffre
            officiel de votre commune figure dans les résultats du contrôle sanitaire publiés
            par le ministère de la Santé, ou sur votre facture d&apos;eau.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://sante.gouv.fr/sante-et-environnement/eaux/eau"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center bg-water-700 text-white px-6 py-3 rounded-xl hover:bg-water-800 transition-colors font-bold text-sm"
            >
              Qualité de l&apos;eau par commune
            </a>
            <Link
              href="/blog/durete-eau-comment-mesurer"
              className="inline-flex items-center justify-center bg-white text-water-800 border border-water-200 px-6 py-3 rounded-xl hover:bg-water-50 transition-colors font-bold text-sm"
            >
              Mesurer la dureté soi-même
            </Link>
          </div>
        </div>
      </section>

      {/* Légende dureté */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-center text-xl font-bold text-gray-900 mb-6">
            Comment interpréter la dureté de l&apos;eau ?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { range: "< 15°f", label: "Douce", color: "bg-green-50 text-green-700 border-green-200" },
              { range: "15 – 25°f", label: "Modérée", color: "bg-amber-50 text-amber-700 border-amber-200" },
              { range: "25 – 35°f", label: "Dure", color: "bg-orange-50 text-orange-700 border-orange-200" },
              { range: "> 35°f", label: "Très dure", color: "bg-red-50 text-red-700 border-red-200" },
            ].map((l) => (
              <div key={l.label} className={`border rounded-xl p-4 text-center ${l.color}`}>
                <div className="font-extrabold text-lg">{l.range}</div>
                <div className="text-sm">{l.label}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            Un adoucisseur est généralement recommandé au-delà de <strong>25°f</strong>.
          </p>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Votre eau est dure ?
          </h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Décrivez votre logement et votre projet : nous vous répondons par email avec des
            conseils adaptés à la dureté de l&apos;eau de votre commune.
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

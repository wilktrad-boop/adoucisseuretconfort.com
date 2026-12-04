"use client";

import Link from "next/link";
import { useState } from "react";
import { getDureteFromCodePostal } from "@/lib/departements-durete";

type State = {
  codePostal: string;
  personnes: number;
  typeLogement: "maison" | "appartement" | "";
  symptomes: string[];
};

const SYMPTOMES = [
  { id: "tartre", label: "Dépôts de calcaire sur la robinetterie" },
  { id: "peau", label: "Peau sèche, cheveux ternes" },
  { id: "electromenager", label: "Électroménager entartré ou en panne" },
  { id: "savon", label: "Difficulté à faire mousser savon/lessive" },
  { id: "traces", label: "Traces blanches sur la vaisselle" },
  { id: "factures", label: "Factures d'énergie qui augmentent" },
];

type Reco = {
  niveau: "pas-besoin" | "anticalcaire" | "adoucisseur-standard" | "adoucisseur-grande-capacite";
  titre: string;
  description: string;
  capacite: string;
  budget: string;
  icon: string;
};

function getRecommandation(th: number, personnes: number, symptomes: number): Reco {
  if (th < 15 && symptomes < 2) {
    return {
      niveau: "pas-besoin",
      titre: "Votre eau est déjà douce",
      description:
        "Avec une dureté inférieure à 15°f, votre eau ne nécessite pas de traitement. Surveillez simplement l'apparition éventuelle de symptômes.",
      capacite: "Aucun équipement nécessaire",
      budget: "0 €",
      icon: "✓",
    };
  }

  if (th < 25) {
    return {
      niveau: "anticalcaire",
      titre: "Un traitement léger suffit",
      description:
        "Votre eau est modérément calcaire. Un anticalcaire à polyphosphates peut suffire à protéger le chauffe-eau, ou un petit adoucisseur pour un confort optimal. Les appareils électroniques ou magnétiques n'ont pas fait la preuve de leur efficacité.",
      capacite: "Anticalcaire ou adoucisseur 10–15 L de résine",
      budget: "300 à 1 200 €",
      icon: "~",
    };
  }

  if (th >= 35 || personnes >= 5) {
    return {
      niveau: "adoucisseur-grande-capacite",
      titre: "Un adoucisseur grande capacité est indispensable",
      description:
        "Votre eau est très dure et votre consommation importante. Un adoucisseur de grande capacité garantit une régénération espacée et une eau parfaitement adoucie en permanence.",
      capacite: "Adoucisseur 25 à 35 L de résine",
      budget: "1 500 à 2 800 €",
      icon: "!",
    };
  }

  return {
    niveau: "adoucisseur-standard",
    titre: "Un adoucisseur standard est recommandé",
    description:
      "Votre eau est dure et un adoucisseur est fortement conseillé pour protéger vos installations et améliorer votre confort quotidien.",
    capacite: `Adoucisseur ${personnes <= 3 ? "15–20" : "20–25"} L de résine`,
    budget: "900 à 1 800 €",
    icon: "✓",
  };
}

export default function DiagnosticTool() {
  const [step, setStep] = useState(1);
  const [state, setState] = useState<State>({
    codePostal: "",
    personnes: 4,
    typeLogement: "",
    symptomes: [],
  });

  const totalSteps = 4;
  const dept = state.codePostal.length >= 2 ? getDureteFromCodePostal(state.codePostal) : null;

  function toggleSymptome(id: string) {
    setState((s) => ({
      ...s,
      symptomes: s.symptomes.includes(id)
        ? s.symptomes.filter((x) => x !== id)
        : [...s.symptomes, id],
    }));
  }

  function reset() {
    setStep(1);
    setState({ codePostal: "", personnes: 4, typeLogement: "", symptomes: [] });
  }

  // Résultat
  if (step === 5 && dept) {
    const reco = getRecommandation(dept.th, state.personnes, state.symptomes.length);
    const hardnessColor =
      dept.th < 15
        ? "text-green-600"
        : dept.th < 25
        ? "text-amber-600"
        : dept.th < 35
        ? "text-orange-600"
        : "text-red-600";

    return (
      <div className="space-y-6">
        {/* Résumé dureté */}
        <div className="bg-gradient-to-br from-water-50 to-white border border-water-100 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-water-700 font-semibold mb-1">
                Votre département
              </div>
              <div className="text-2xl font-extrabold text-water-900">
                {dept.nom} ({state.codePostal.substring(0, 2)})
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase tracking-wider text-water-700 font-semibold mb-1">
                Dureté estimée
              </div>
              <div className={`text-4xl font-extrabold ${hardnessColor}`}>{dept.th}°f</div>
            </div>
          </div>
        </div>

        {/* Recommandation */}
        <div className="bg-white border-2 border-water-500 rounded-2xl p-6 md:p-8 shadow-xl shadow-water-100">
          <div className="flex items-start gap-4">
            <div className="bg-water-600 text-white w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-extrabold text-xl">
              {reco.icon}
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-wider text-water-600 font-bold mb-1">
                Notre recommandation
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-3">
                {reco.titre}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-5">{reco.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">
                    Équipement
                  </div>
                  <div className="font-bold text-gray-900">{reco.capacite}</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">
                    Budget indicatif
                  </div>
                  <div className="font-bold text-gray-900">{reco.budget}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contexte */}
        <div className="bg-gray-50 rounded-xl p-5 text-sm text-gray-600">
          <p className="font-semibold text-gray-900 mb-2">Contexte de votre diagnostic :</p>
          <ul className="space-y-1">
            <li>
              • Logement : <strong>{state.typeLogement || "non précisé"}</strong>
            </li>
            <li>
              • Foyer de <strong>{state.personnes} personne{state.personnes > 1 ? "s" : ""}</strong>
            </li>
            <li>
              • <strong>{state.symptomes.length}</strong> symptôme{state.symptomes.length > 1 ? "s" : ""}{" "}
              identifié{state.symptomes.length > 1 ? "s" : ""}
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/devis"
            className="flex-1 inline-flex items-center justify-center bg-water-700 text-white px-6 py-3.5 rounded-xl hover:bg-water-800 transition-colors font-bold text-sm shadow-lg shadow-water-700/20"
          >
            Décrire mon projet →
          </Link>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center bg-white text-gray-700 border border-gray-200 px-6 py-3.5 rounded-xl hover:bg-gray-50 transition-colors font-bold text-sm"
          >
            Refaire le diagnostic
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center">
          Cette estimation est indicative. Pour un diagnostic précis, un test de dureté sur place est recommandé.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2 text-xs font-semibold text-gray-500">
          <span>Étape {step} sur {totalSteps}</span>
          <span>{Math.round((step / totalSteps) * 100)}%</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-water-600 transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1 : Code postal */}
      {step === 1 && (
        <div>
          <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-2">
            Quel est votre code postal ?
          </h3>
          <p className="text-gray-500 mb-6 text-sm">
            Cela nous permet d&apos;estimer la dureté de l&apos;eau dans votre commune.
          </p>
          <input
            type="text"
            inputMode="numeric"
            maxLength={5}
            value={state.codePostal}
            onChange={(e) =>
              setState({ ...state, codePostal: e.target.value.replace(/\D/g, "") })
            }
            placeholder="Ex : 26000"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-water-500 focus:border-transparent transition"
            autoFocus
          />
          {dept && (
            <p className="mt-3 text-sm text-water-700 bg-water-50 rounded-lg px-3 py-2">
              📍 Département reconnu : <strong>{dept.nom}</strong> — dureté moyenne {dept.th}°f
            </p>
          )}
          <button
            type="button"
            disabled={!dept}
            onClick={() => setStep(2)}
            className="mt-6 w-full bg-water-700 text-white font-bold py-3.5 rounded-xl hover:bg-water-800 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continuer →
          </button>
        </div>
      )}

      {/* Step 2 : Type de logement */}
      {step === 2 && (
        <div>
          <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-2">
            Dans quel type de logement habitez-vous ?
          </h3>
          <p className="text-gray-500 mb-6 text-sm">
            L&apos;installation diffère selon le type de bien.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {(["maison", "appartement"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setState({ ...state, typeLogement: t })}
                className={`p-6 rounded-xl border-2 transition-all text-center ${
                  state.typeLogement === t
                    ? "border-water-600 bg-water-50"
                    : "border-gray-200 hover:border-water-300"
                }`}
              >
                <div className="text-3xl mb-2">{t === "maison" ? "🏠" : "🏢"}</div>
                <div className="font-bold capitalize text-gray-900">{t}</div>
              </button>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-6 py-3.5 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 transition text-sm"
            >
              ← Retour
            </button>
            <button
              type="button"
              disabled={!state.typeLogement}
              onClick={() => setStep(3)}
              className="flex-1 bg-water-700 text-white font-bold py-3.5 rounded-xl hover:bg-water-800 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continuer →
            </button>
          </div>
        </div>
      )}

      {/* Step 3 : Personnes */}
      {step === 3 && (
        <div>
          <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-2">
            Combien de personnes dans le foyer ?
          </h3>
          <p className="text-gray-500 mb-6 text-sm">
            La consommation d&apos;eau détermine la capacité nécessaire.
          </p>
          <div className="bg-water-50 rounded-2xl p-8 text-center">
            <div className="text-6xl font-extrabold text-water-900 mb-4">{state.personnes}</div>
            <input
              type="range"
              min="1"
              max="8"
              value={state.personnes}
              onChange={(e) => setState({ ...state, personnes: parseInt(e.target.value) })}
              className="w-full accent-water-600"
            />
            <div className="flex justify-between text-xs text-water-700 mt-2">
              <span>1</span>
              <span>8+</span>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-6 py-3.5 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 transition text-sm"
            >
              ← Retour
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="flex-1 bg-water-700 text-white font-bold py-3.5 rounded-xl hover:bg-water-800 transition-colors text-sm"
            >
              Continuer →
            </button>
          </div>
        </div>
      )}

      {/* Step 4 : Symptômes */}
      {step === 4 && (
        <div>
          <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-2">
            Observez-vous l&apos;un de ces problèmes chez vous ?
          </h3>
          <p className="text-gray-500 mb-6 text-sm">
            Cochez tout ce qui s&apos;applique (facultatif).
          </p>
          <div className="space-y-2">
            {SYMPTOMES.map((s) => (
              <label
                key={s.id}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  state.symptomes.includes(s.id)
                    ? "border-water-600 bg-water-50"
                    : "border-gray-200 hover:border-water-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={state.symptomes.includes(s.id)}
                  onChange={() => toggleSymptome(s.id)}
                  className="w-5 h-5 accent-water-600"
                />
                <span className="text-sm font-medium text-gray-800">{s.label}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="px-6 py-3.5 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 transition text-sm"
            >
              ← Retour
            </button>
            <button
              type="button"
              onClick={() => setStep(5)}
              className="flex-1 bg-water-700 text-white font-bold py-3.5 rounded-xl hover:bg-water-800 transition-colors text-sm"
            >
              Voir mon diagnostic →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

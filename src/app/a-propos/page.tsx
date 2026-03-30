import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "A propos",
  description:
    "Découvrez Adoucisseur et Confort, votre ressource de confiance pour le traitement de l'eau et le confort de votre habitat.",
};

export default function AProposPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">A propos</h1>
      <div className="prose max-w-none">
        <p>
          Bienvenue sur <strong>Adoucisseur et Confort</strong>, votre guide de
          r&eacute;f&eacute;rence pour tout ce qui concerne le traitement de l&apos;eau et
          le confort de votre maison.
        </p>
        <p>
          Notre mission est de vous fournir des informations claires et
          pratiques sur les adoucisseurs d&apos;eau, la plomberie, le chauffage et
          l&apos;am&eacute;nagement de votre habitat. Que vous souhaitiez lutter contre
          le calcaire, am&eacute;liorer la qualit&eacute; de votre eau ou optimiser le
          confort thermique de votre logement, nos articles vous guident pas
          &agrave; pas.
        </p>
        <p>
          Nous croyons qu&apos;un habitat sain passe par une eau de qualit&eacute; et
          des &eacute;quipements bien entretenus. C&apos;est pourquoi nous partageons
          r&eacute;guli&egrave;rement des conseils d&apos;experts, des comparatifs et des
          retours d&apos;exp&eacute;rience pour vous aider &agrave; faire les meilleurs choix.
        </p>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Quelles données collecte adoucisseuretconfort.com, pourquoi, combien de temps, et comment exercer vos droits.",
  alternates: { canonical: "/confidentialite" },
  robots: { index: false, follow: true },
};

export default function ConfidentialitePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Politique de confidentialité</h1>
      <div className="prose max-w-none">
        <h2>Données collectées</h2>
        <p>
          Le site ne collecte des données personnelles que lorsque vous remplissez le formulaire de
          projet (<Link href="/devis">/devis</Link>) ou le{" "}
          <Link href="/contact">formulaire de contact</Link> : nom, prénom, email, téléphone et code
          postal si vous les indiquez, type de logement, description de votre projet.
        </p>

        <h2>Utilisation</h2>
        <p>
          Ces données servent uniquement à répondre à votre demande. Elles ne sont ni vendues, ni
          louées, ni transmises à des installateurs ou à des plateformes de mise en relation. Base
          légale : votre demande (mesures précontractuelles et intérêt légitime à vous répondre).
        </p>

        <h2>Prestataires</h2>
        <p>
          Les formulaires sont acheminés par Formspree (Formspree Inc., États-Unis), qui transmet le
          message à la boîte email de l&apos;éditeur. Le site est hébergé par Vercel Inc.
          (États-Unis). Ces prestataires encadrent les transferts hors de l&apos;Union européenne
          par des clauses contractuelles types.
        </p>

        <h2>Durée de conservation</h2>
        <p>Les messages sont conservés au plus 3 ans après le dernier échange, puis supprimés.</p>

        <h2>Cookies</h2>
        <p>
          Le site ne dépose pas de cookie publicitaire ni de mesure d&apos;audience.
        </p>

        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander l&apos;accès, la rectification ou la suppression de vos données, ou
          vous opposer à leur traitement, via le <Link href="/contact">formulaire de contact</Link>.
          Vous pouvez aussi saisir la CNIL (cnil.fr).
        </p>
      </div>
    </div>
  );
}

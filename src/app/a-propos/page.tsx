import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Adoucisseur et Confort est un guide indépendant sur le traitement de l'eau et le confort de la maison : qui écrit, comment les articles sont vérifiés et mis à jour.",
  alternates: { canonical: "/a-propos" },
};

export default function AProposPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">À propos</h1>
      <div className="prose max-w-none">
        <p>
          <strong>Adoucisseur et Confort</strong> est un guide indépendant sur le traitement de
          l&apos;eau et le confort de la maison : adoucisseurs, calcaire, qualité de l&apos;eau du
          robinet, plomberie, chauffage et rénovation.
        </p>

        <h2>Ce que nous faisons, et ce que nous ne faisons pas</h2>
        <p>
          Nous expliquons comment fonctionnent les équipements, combien ils coûtent et comment les
          entretenir, pour que vous puissiez comparer des devis en connaissance de cause. Nous ne
          vendons pas d&apos;appareil et nous n&apos;installons rien : pour des travaux, adressez-vous
          à des professionnels de votre secteur et demandez plusieurs devis.
        </p>

        <h2>Comment les articles sont préparés</h2>
        <ul>
          <li>
            Les prix sont donnés en fourchettes constatées, avec la date de mise à jour affichée en
            tête de chaque article.
          </li>
          <li>
            La réglementation (normes d&apos;installation, qualité de l&apos;eau potable) et les aides
            sont vérifiées sur les sources officielles : ministère de la Santé, ARS,
            service-public.fr, France Rénov&apos;.
          </li>
          <li>Les articles les plus consultés sont relus et actualisés régulièrement.</li>
        </ul>

        <h2>Par où commencer</h2>
        <ul>
          <li>
            <Link href="/diagnostic">Le diagnostic</Link> : quel adoucisseur selon la dureté de
            l&apos;eau de votre commune et la taille de votre foyer.
          </li>
          <li>
            <Link href="/blog/adoucisseur-d-eau-maison-guide-complet">
              Le guide complet de l&apos;adoucisseur d&apos;eau
            </Link>
            .
          </li>
          <li>
            <Link href="/faq">La FAQ</Link> : les questions les plus fréquentes.
          </li>
        </ul>

        <p>
          Une erreur, une question ? <Link href="/contact">Écrivez-nous</Link>.
        </p>
      </div>
    </div>
  );
}

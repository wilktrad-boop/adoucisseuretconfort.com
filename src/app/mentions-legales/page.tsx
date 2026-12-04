import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site adoucisseuretconfort.com : éditeur, hébergeur, propriété intellectuelle.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Mentions légales</h1>
      <div className="prose max-w-none">
        <h2>Éditeur</h2>
        <p>
          Le site adoucisseuretconfort.com est édité par Willy Paul, éditeur indépendant de sites
          d&apos;information. Contact : <Link href="/contact">formulaire de contact</Link>.
        </p>

        <h2>Hébergement</h2>
        <p>
          Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis —{" "}
          <a href="https://vercel.com" rel="noopener">vercel.com</a>.
        </p>

        <h2>Nature du site</h2>
        <p>
          Adoucisseur et Confort est un site d&apos;information sur le traitement de l&apos;eau et le
          confort de la maison. L&apos;éditeur n&apos;est ni installateur ni vendeur d&apos;appareils.
          Les prix cités sont des fourchettes constatées à la date de mise à jour indiquée sur chaque
          article ; ils ne constituent pas une offre. Pour des travaux, faites établir des devis par
          des professionnels.
        </p>
        <p>
          Certains articles contiennent des liens vers d&apos;autres sites, dont des sites
          partenaires. L&apos;éditeur n&apos;est pas responsable de leur contenu.
        </p>

        <h2>Propriété intellectuelle</h2>
        <p>
          Les textes et images de ce site sont protégés. Toute reproduction sans autorisation est
          interdite. Une citation courte avec un lien vers la page source est la bienvenue.
        </p>

        <h2>Données personnelles</h2>
        <p>
          Voir la <Link href="/confidentialite">politique de confidentialité</Link>.
        </p>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion, { type FaqCategory } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ : toutes vos questions sur l'adoucisseur d'eau",
  description:
    "Réponses aux questions fréquentes sur l'installation, l'entretien, le prix et le fonctionnement d'un adoucisseur d'eau. Tout ce qu'il faut savoir avant d'équiper votre maison.",
};

const categories: FaqCategory[] = [
  {
    title: "Fonctionnement",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-water-600">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" fill="currentColor" opacity="0.2" />
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
    ),
    items: [
      {
        q: "Comment fonctionne un adoucisseur d'eau ?",
        a: "Un adoucisseur d'eau utilise une résine échangeuse d'ions qui capte les ions calcium et magnésium (responsables du calcaire) et les remplace par des ions sodium. Quand la résine est saturée, elle se régénère automatiquement avec une solution saline (le sel que vous ajoutez dans le bac).",
      },
      {
        q: "L'adoucisseur rend-il l'eau potable ?",
        a: "L'eau adoucie reste potable dans la majorité des cas. Elle contient légèrement plus de sodium (quelques mg/L), mais bien en dessous des seuils sanitaires. Les personnes suivant un régime strict sans sel doivent toutefois consulter leur médecin. De nombreux foyers conservent un robinet d'eau non adoucie en cuisine pour la boisson et la cuisson.",
      },
      {
        q: "Quelle est la différence entre eau adoucie et eau déminéralisée ?",
        a: "L'eau adoucie a été débarrassée du calcium et du magnésium mais conserve tous les autres minéraux. L'eau déminéralisée, elle, ne contient plus aucun minéral (utilisée pour les fers à repasser, batteries, etc.). Les deux ne sont pas comparables pour un usage sanitaire courant.",
      },
      {
        q: "Quelle dureté d'eau est considérée comme dure ?",
        a: "En dessous de 15°f l'eau est douce, entre 15 et 25°f elle est modérée, entre 25 et 35°f elle est dure, et au-delà de 35°f elle est très dure. Un adoucisseur est généralement recommandé à partir de 25°f.",
      },
      {
        q: "Pourquoi mon eau a-t-elle un goût salé après l'adoucisseur ?",
        a: "Un léger goût salé est anormal. Il peut signaler un mauvais réglage du temps de rinçage, une régénération trop fréquente ou un problème sur la vanne. Faites vérifier votre appareil par un professionnel.",
      },
    ],
  },
  {
    title: "Installation",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-water-600">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="currentColor" fillOpacity="0.15" />
      </svg>
    ),
    items: [
      {
        q: "Où installer un adoucisseur d'eau chez soi ?",
        a: "L'adoucisseur s'installe sur l'arrivée d'eau générale de la maison, après le compteur et avant le ballon d'eau chaude. Les emplacements privilégiés sont le garage, le cellier, la buanderie ou un local technique. Prévoyez un accès à une évacuation (évier, siphon) pour le rejet de saumure.",
      },
      {
        q: "Puis-je installer un adoucisseur moi-même ?",
        a: "C'est techniquement possible pour un bricoleur expérimenté, mais déconseillé. Une mauvaise installation peut générer des fuites, un mauvais fonctionnement et l'annulation de la garantie. De plus, un installateur professionnel sera responsable de la conformité sanitaire.",
      },
      {
        q: "Combien de place faut-il prévoir ?",
        a: "Un adoucisseur monobloc standard occupe environ 50 × 50 cm au sol pour une hauteur de 90 à 110 cm. Les modèles bi-bloc (cuve + bac à sel séparés) demandent plus de surface mais peuvent s'adapter à des espaces plus contraints.",
      },
      {
        q: "L'installation nécessite-t-elle une coupure d'eau ?",
        a: "Oui, l'installation nécessite de couper l'eau pendant 2 à 4 heures en général. L'installateur planifie cette coupure à l'avance pour minimiser la gêne.",
      },
      {
        q: "Faut-il une prise électrique à proximité ?",
        a: "Oui, la plupart des adoucisseurs électroniques nécessitent une prise 230V standard. Certains modèles mécaniques (à turbine hydraulique) fonctionnent sans électricité, utile en zone isolée.",
      },
    ],
  },
  {
    title: "Entretien",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-water-600">
        <path d="M12 20h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    items: [
      {
        q: "Quel entretien pour un adoucisseur ?",
        a: "L'entretien courant se limite à :\n- Vérifier le niveau de sel chaque mois\n- Nettoyer le bac à sel une fois par an\n- Programmer une visite d'entretien professionnelle tous les 1 à 2 ans\n\nLa résine se remplace tous les 10 à 15 ans selon la qualité de l'eau.",
      },
      {
        q: "Combien de sel consomme un adoucisseur ?",
        a: "Un foyer de 4 personnes consomme en moyenne 50 à 120 kg de sel par an. Cela dépend de la dureté de l'eau, de la consommation d'eau et du réglage de l'appareil. Pour une eau très dure, prévoyez jusqu'à 150 kg/an.",
      },
      {
        q: "Quel type de sel utiliser ?",
        a: "Privilégiez des pastilles de sel compressé à haute pureté (≥ 99,5 % NaCl), spécifiquement conçues pour adoucisseur. Évitez le sel de déneigement ou le sel alimentaire qui contiennent des impuretés nocives pour la résine.",
      },
      {
        q: "Que faire si mon adoucisseur forme un pont de sel ?",
        a: "Un pont de sel est une croûte dure qui se forme dans le bac et empêche le sel de descendre. Cassez-le délicatement avec un bâton en bois, versez de l'eau tiède pour dissoudre les résidus, puis reprogrammez une régénération manuelle.",
      },
      {
        q: "L'adoucisseur peut-il tomber en panne ?",
        a: "Comme tout appareil, un adoucisseur peut connaître des pannes : vanne défectueuse, capteur encrassé, résine colmatée. Avec un entretien régulier, la durée de vie moyenne est de 15 à 20 ans.",
      },
    ],
  },
  {
    title: "Prix & aides",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-water-600">
        <circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.15" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M12 7v10M9 10h5a2 2 0 1 1 0 4H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    items: [
      {
        q: "Combien coûte un adoucisseur d'eau ?",
        a: "Les prix varient selon la capacité et les options :\n- Entrée de gamme : 500 à 800 €\n- Milieu de gamme : 800 à 1 500 €\n- Haut de gamme : 1 500 à 3 000 €\n\nAjoutez 200 à 500 € pour l'installation par un professionnel.",
      },
      {
        q: "Quelles aides financières pour un adoucisseur ?",
        a: "L'adoucisseur n'est généralement pas éligible à MaPrimeRénov' ni à la TVA réduite. En revanche, certaines collectivités ou distributeurs proposent des offres commerciales. Pour les travaux associés d'isolation ou de chauffage, des aides existent.",
      },
      {
        q: "Quel est le coût annuel d'utilisation ?",
        a: "Coût annuel moyen pour un foyer de 4 personnes :\n- Sel : 25 à 50 €\n- Électricité : 5 à 15 €\n- Eau de régénération : 5 à 10 €\n- Entretien pro (amorti) : 50 à 100 €\n\nTotal : environ 100 à 175 € par an.",
      },
      {
        q: "Un adoucisseur est-il rentable ?",
        a: "Oui, dans la plupart des cas. Les économies se font sur : la durée de vie prolongée des appareils (lave-linge, chauffe-eau), moins de détartrage et de produits anticalcaires, et jusqu'à 25 % d'économies sur les produits d'entretien. Rentabilité moyenne : 3 à 5 ans dans une zone à eau très calcaire.",
      },
    ],
  },
  {
    title: "Divers",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-water-600">
        <circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.15" />
        <path d="M9.1 9a3 3 0 1 1 5.8 1c0 2-3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    items: [
      {
        q: "Un adoucisseur peut-il s'installer en appartement ?",
        a: "Oui, il existe des modèles compacts spécifiquement conçus pour les appartements (monobloc, format frigo de 40 × 50 cm). La principale contrainte est de trouver un emplacement avec arrivée d'eau, évacuation et prise électrique.",
      },
      {
        q: "Mon syndic peut-il s'opposer à l'installation ?",
        a: "L'adoucisseur étant installé à l'intérieur de votre logement, après le compteur, le syndic ne peut généralement pas s'y opposer. Toutefois, si vous devez passer par des parties communes pour l'évacuation, un accord peut être nécessaire.",
      },
      {
        q: "L'eau adoucie est-elle bonne pour la peau et les cheveux ?",
        a: "Oui, l'eau adoucie est souvent plus agréable pour la peau (moins d'irritations, cheveux plus doux). Elle limite aussi le dépôt calcaire dans la salle de bain, réduisant le besoin de produits ménagers.",
      },
      {
        q: "Y a-t-il un risque pour les canalisations en cuivre ?",
        a: "Une eau trop douce (< 5°f) peut être légèrement agressive pour les vieilles canalisations en cuivre. C'est pourquoi un bon adoucisseur se règle pour obtenir une eau autour de 8 à 12°f, préservant les canalisations tout en éliminant le calcaire.",
      },
      {
        q: "Combien de temps dure un adoucisseur ?",
        a: "Un adoucisseur de qualité correctement entretenu dure 15 à 20 ans. La résine se remplace tous les 10 à 15 ans, ce qui prolonge significativement sa durée de vie.",
      },
    ],
  },
];

// JSON-LD structured data for FAQ schema
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: categories.flatMap((cat) =>
    cat.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    }))
  ),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%)" }}
      >
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        <div className="max-w-4xl mx-auto px-4 pt-14 pb-20 relative text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 9a3 3 0 1 1 5.8 1c0 2-3 3-3 3M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
            Questions fréquentes
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Toutes vos questions,{" "}
            <span className="text-water-200">nos réponses</span>
          </h1>
          <p className="text-water-100 text-lg max-w-xl mx-auto">
            Fonctionnement, installation, prix, entretien : retrouvez les réponses aux
            questions les plus fréquentes sur l&apos;adoucisseur d&apos;eau.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <FaqAccordion categories={categories} />
      </section>

      {/* CTA */}
      <section className="bg-water-50 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-water-900 mb-4 tracking-tight">
            Une autre question ?
          </h2>
          <p className="text-water-700 mb-8 max-w-xl mx-auto">
            Nos experts répondent à toutes vos interrogations sous 24h. N&apos;hésitez pas à nous
            contacter pour un conseil personnalisé.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-water-700 text-white px-8 py-3.5 rounded-xl hover:bg-water-800 transition-colors font-bold text-sm shadow-lg shadow-water-700/20"
            >
              Poser ma question
            </Link>
            <Link
              href="/devis"
              className="inline-flex items-center justify-center bg-white text-water-700 border border-water-200 px-8 py-3.5 rounded-xl hover:bg-water-50 transition-colors font-bold text-sm"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

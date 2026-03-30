import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez l'équipe d'Adoucisseur et Confort pour toute question sur le traitement de l'eau et le confort maison.",
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact</h1>
      <p className="text-gray-600 mb-8">
        Vous avez une question, une suggestion ou souhaitez collaborer avec
        nous ? N&apos;h&eacute;sitez pas &agrave; nous contacter.
      </p>
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
        <p className="text-gray-700">
          <strong>Email :</strong>{" "}
          <a
            href="mailto:contact@adoucisseuretconfort.com"
            className="text-blue-700 hover:underline"
          >
            contact@adoucisseuretconfort.com
          </a>
        </p>
      </div>
    </div>
  );
}

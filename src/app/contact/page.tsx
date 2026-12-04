import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Une question sur le traitement de l'eau, un article ou un partenariat ? Écrivez à Adoucisseur et Confort via le formulaire de contact.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact</h1>
      <p className="text-gray-600 mb-4">
        Une question sur un article, une remarque, une proposition de partenariat ? Écrivez-nous
        avec le formulaire ci-dessous, nous répondons par email.
      </p>
      <p className="text-gray-600 mb-8">
        Pour un projet d&apos;adoucisseur ou de travaux, la page{" "}
        <Link href="/devis" className="text-water-700 underline">
          Décrire mon projet
        </Link>{" "}
        pose les bonnes questions sur votre logement.
      </p>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-lg shadow-gray-100 p-6 md:p-8">
        <ContactForm />
      </div>
    </div>
  );
}

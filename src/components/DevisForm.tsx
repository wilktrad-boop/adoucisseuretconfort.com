"use client";

import { useState } from "react";
import { FORMSPREE_ENDPOINT } from "@/lib/site";
import { compterDemande } from "@/lib/suivi";

const SERVICES = [
  "Installation d'adoucisseur",
  "Entretien & maintenance",
  "Diagnostic qualité d'eau",
  "Installation chauffe-eau",
  "Conseil & audit énergétique",
  "Dépannage plomberie",
];

type FormData = {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  codePostal: string;
  typeHabitation: string;
  services: string[];
  message: string;
};

const EMPTY: FormData = {
  nom: "",
  prenom: "",
  email: "",
  telephone: "",
  codePostal: "",
  typeHabitation: "maison",
  services: [],
  message: "",
};

export default function DevisForm() {
  const [form, setForm] = useState<FormData>(EMPTY);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function toggleService(s: string) {
    setForm((f) => ({
      ...f,
      services: f.services.includes(s)
        ? f.services.filter((x) => x !== s)
        : [...f.services, s],
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          services: form.services.join(", "),
        }),
      });

      if (res.ok) {
        compterDemande("devis");
        setSubmitted(true);
      } else {
        setError("Une erreur est survenue. Veuillez réessayer ou nous contacter par email.");
      }
    } catch {
      setError("Une erreur est survenue. Vérifiez votre connexion internet.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-water-50 border border-water-200 rounded-2xl p-10 text-center">
        <div className="w-16 h-16 bg-water-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-water-600">
            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="text-2xl font-extrabold text-water-900 mb-2">Demande envoyée !</h2>
        <p className="text-water-700">
          Merci {form.prenom} ! Nous avons bien reçu votre demande et vous répondrons
          à l&apos;adresse <strong>{form.email}</strong>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Identité */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-1">
            Prénom <span className="text-red-500">*</span>
          </label>
          <input
            id="prenom"
            name="prenom"
            type="text"
            required
            value={form.prenom}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-water-500 focus:border-transparent transition"
            placeholder="Marie"
          />
        </div>
        <div>
          <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
            Nom <span className="text-red-500">*</span>
          </label>
          <input
            id="nom"
            name="nom"
            type="text"
            required
            value={form.nom}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-water-500 focus:border-transparent transition"
            placeholder="Dupont"
          />
        </div>
      </div>

      {/* Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-water-500 focus:border-transparent transition"
            placeholder="marie@exemple.fr"
          />
        </div>
        <div>
          <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-1">
            Téléphone
          </label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            value={form.telephone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-water-500 focus:border-transparent transition"
            placeholder="06 12 34 56 78"
          />
        </div>
      </div>

      {/* Localisation + type habitation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
        <div>
          <label htmlFor="codePostal" className="block text-sm font-medium text-gray-700 mb-1">
            Code postal / Ville
          </label>
          <input
            id="codePostal"
            name="codePostal"
            type="text"
            value={form.codePostal}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-water-500 focus:border-transparent transition"
            placeholder="26000 Valence"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Type d&apos;habitation</p>
          <div className="flex gap-4">
            {["maison", "appartement"].map((t) => (
              <label key={t} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="typeHabitation"
                  value={t}
                  checked={form.typeHabitation === t}
                  onChange={handleChange}
                  className="accent-water-600"
                />
                <span className="text-sm text-gray-700 capitalize">{t}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">
          Service(s) souhaité(s) <span className="text-red-500">*</span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SERVICES.map((s) => (
            <label key={s} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={form.services.includes(s)}
                onChange={() => toggleService(s)}
                className="accent-water-600 w-4 h-4"
              />
              <span className="text-sm text-gray-700 group-hover:text-water-700 transition-colors">
                {s}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Informations complémentaires
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-water-500 focus:border-transparent transition resize-none"
          placeholder="Décrivez votre situation, vos contraintes ou toute information utile..."
        />
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || form.services.length === 0}
        className="w-full bg-water-700 text-white font-bold py-3.5 rounded-xl hover:bg-water-800 transition-colors text-sm shadow-lg shadow-water-700/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            Envoi en cours...
          </>
        ) : (
          "Envoyer ma demande"
        )}
      </button>
      <p className="text-xs text-gray-400 text-center">
        Gratuit et sans engagement. Vos données servent uniquement à répondre à votre demande et
        ne sont ni vendues ni transmises à des tiers (
        <a href="/confidentialite" className="underline">confidentialité</a>).
      </p>
    </form>
  );
}

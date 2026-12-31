"use client";

import { useState } from "react";
import { FORMSPREE_ENDPOINT } from "@/lib/site";
import { compterDemande } from "@/lib/suivi";

const FIELD =
  "w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-water-500 focus:border-transparent transition";

export default function ContactForm() {
  const [form, setForm] = useState({ nom: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: "Contact adoucisseuretconfort.com" }),
      });
      if (res.ok) compterDemande("contact");
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="bg-water-50 border border-water-100 rounded-xl p-6 text-water-800">
        Merci, votre message est bien parti. Nous vous répondrons à l&apos;adresse{" "}
        <strong>{form.email}</strong>.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
            Nom <span className="text-red-500">*</span>
          </label>
          <input id="nom" name="nom" required value={form.nom} onChange={handleChange} className={FIELD} />
        </div>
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
            className={FIELD}
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={handleChange}
          className={`${FIELD} resize-none`}
        />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-600">
          L&apos;envoi a échoué. Vérifiez votre connexion et réessayez.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-water-700 text-white font-bold py-3 rounded-xl hover:bg-water-800 transition-colors disabled:opacity-60"
      >
        {status === "loading" ? "Envoi en cours..." : "Envoyer"}
      </button>
      <p className="text-xs text-gray-400 text-center">
        Vos données servent uniquement à vous répondre (
        <a href="/confidentialite" className="underline">confidentialité</a>).
      </p>
    </form>
  );
}

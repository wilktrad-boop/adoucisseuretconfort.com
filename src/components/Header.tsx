"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { name: "Adoucisseurs", href: "/blog?cat=adoucisseur" },
  { name: "Plomberie", href: "/blog?cat=plomberie" },
  { name: "Chauffage", href: "/blog?cat=chauffage" },
  { name: "Maison", href: "/blog?cat=maison" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

function WaterDropIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      className="text-water-500"
    >
      <path
        d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z"
        fill="currentColor"
        opacity="0.2"
      />
      <path
        d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-water-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <WaterDropIcon />
            <span className="text-lg font-bold text-water-900 group-hover:text-water-700 transition-colors tracking-tight">
              Adoucisseur<span className="text-water-500">&amp;</span>Confort
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-water-700 hover:bg-water-50 px-3 py-2 rounded-lg transition-all"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/devis"
              className="ml-2 text-sm font-bold bg-water-600 text-white px-4 py-2 rounded-lg hover:bg-water-700 transition-colors"
            >
              Devis gratuit
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-water-700"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="md:hidden pb-4 border-t border-water-100 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block text-sm font-medium text-gray-600 hover:text-water-700 hover:bg-water-50 px-3 py-2.5 rounded-lg transition-all"
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/devis"
              className="block mt-2 text-sm font-bold bg-water-600 text-white px-3 py-2.5 rounded-lg hover:bg-water-700 transition-colors text-center"
              onClick={() => setMobileOpen(false)}
            >
              Devis gratuit
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

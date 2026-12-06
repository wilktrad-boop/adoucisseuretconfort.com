import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Adoucisseur et Confort — Traitement de l'eau et confort maison",
    template: "%s | Adoucisseur et Confort",
  },
  description:
    "Guide complet sur les adoucisseurs d'eau, le traitement du calcaire et le confort de votre maison. Conseils, comparatifs et astuces.",
  metadataBase: new URL("https://www.adoucisseuretconfort.com"),
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "Adoucisseur et Confort",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} h-full antialiased`}>
      <head>
        <script src="https://mesure.timevo.io/api/script.js" data-site-id="62390e8d360b" defer />
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-900 font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

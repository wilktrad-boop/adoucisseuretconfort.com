import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-water-900 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-water-300">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" fill="currentColor" opacity="0.3" />
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
              <span className="text-lg font-bold tracking-tight">
                Adoucisseur<span className="text-water-300">&amp;</span>Confort
              </span>
            </div>
            <p className="text-water-200 text-sm leading-relaxed max-w-sm">
              Guide ind&eacute;pendant sur le traitement de l&apos;eau et le confort de la maison :
              adoucisseurs, plomberie, chauffage. Prix et r&eacute;glementation v&eacute;rifi&eacute;s et dat&eacute;s.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-water-200 mb-4 text-sm uppercase tracking-wider">Rubriques</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/blog?cat=adoucisseur" className="text-water-300 hover:text-white transition-colors">Adoucisseurs d&apos;eau</Link></li>
              <li><Link href="/blog?cat=plomberie" className="text-water-300 hover:text-white transition-colors">Plomberie</Link></li>
              <li><Link href="/blog?cat=chauffage" className="text-water-300 hover:text-white transition-colors">Chauffage</Link></li>
              <li><Link href="/blog?cat=maison" className="text-water-300 hover:text-white transition-colors">Maison &amp; Confort</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-water-200 mb-4 text-sm uppercase tracking-wider">Informations</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/a-propos" className="text-water-300 hover:text-white transition-colors">&Agrave; propos</Link></li>
              <li><Link href="/contact" className="text-water-300 hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/blog" className="text-water-300 hover:text-white transition-colors">Tous les articles</Link></li>
              <li><Link href="/mentions-legales" className="text-water-300 hover:text-white transition-colors">Mentions l&eacute;gales</Link></li>
              <li><Link href="/confidentialite" className="text-water-300 hover:text-white transition-colors">Confidentialit&eacute;</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-water-800 text-center text-xs text-water-400">
          &copy; {new Date().getFullYear()} adoucisseuretconfort.com &mdash; Tous droits r&eacute;serv&eacute;s
        </div>
      </div>
    </footer>
  );
}

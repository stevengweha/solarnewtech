import Link from "next/link";
import { Sun, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-solar-500 rounded-lg flex items-center justify-center">
                <Sun className="w-5 h-5 text-slate-950" />
              </div>
              <span className="font-display text-xl font-bold text-white">
                Solar<span className="text-solar-400">NewTech</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Votre partenaire de confiance pour l'énergie solaire. Panneaux, onduleurs,
              batteries — des solutions adaptées à chaque projet.
            </p>
            <div className="flex flex-col gap-2 mt-6 text-sm text-slate-500">
              <a href="mailto:contact@solartech.fr" className="flex items-center gap-2 hover:text-solar-400 transition-colors">
                <Mail className="w-4 h-4" /> contact@solartech.fr
              </a>
              <a href="tel:+33123456789" className="flex items-center gap-2 hover:text-solar-400 transition-colors">
                <Phone className="w-4 h-4" /> +237 698 784 865
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> centre ville, yaounde Cameroun
              </span>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/produits",  label: "Catalogue produits" },
                { href: "/a-propos",  label: "Notre histoire" },
                { href: "/faq",       label: "FAQ" },
                { href: "/contact",   label: "Contact & Devis" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-slate-400 hover:text-solar-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Produits</h3>
            <ul className="space-y-2 text-sm">
              {[
                "Panneaux Solaires",
                "Onduleurs",
                "Batteries",
                "Kits Complets",
                "Accessoires",
              ].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/produits?categorie=${cat.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-slate-400 hover:text-solar-400 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row
                        items-center justify-between gap-4 text-xs text-slate-600">
          <span>© {new Date().getFullYear()} SolarTech. Tous droits réservés.</span>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-slate-400 transition-colors">Mentions légales</Link>
            <Link href="#" className="hover:text-slate-400 transition-colors">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { clsx } from "clsx";

const faqData = [
  { q: "Comment fonctionne un panneau solaire ?", a: "Un panneau solaire convertit la lumière du soleil en électricité via l'effet photovoltaïque. Les cellules en silicium absorbent les photons et génèrent un courant continu, converti en courant alternatif par l'onduleur pour alimenter vos appareils." },
  { q: "Quelle puissance me faut-il ?", a: "Cela dépend de votre consommation annuelle. Comptez environ 1 kWc pour 1 000 kWh/an. Notre équipe vous aide à dimensionner gratuitement votre installation selon vos factures et votre toiture." },
  { q: "Quelle est la durée de vie d'une installation ?", a: "Les panneaux durent 25 à 30 ans avec une légère baisse de rendement (~0,5 %/an). Les onduleurs se remplacent après 10-15 ans, les batteries LiFePO4 durent 10-15 ans." },
  { q: "Livrez-vous partout en France ?", a: "Oui, toute la France métropolitaine et la Corse. Des frais spécifiques peuvent s'appliquer selon votre zone. Contactez-nous pour un devis livraison." },
  { q: "Quelles garanties proposez-vous ?", a: "10 à 25 ans de garantie fabricant sur les panneaux, 5 ans sur les onduleurs (extensible), et SAV réactif sous 48 h ouvrées." },
  { q: "Puis-je installer les équipements moi-même ?", a: "Les kits autonomes (camping-car, abri) peuvent être montés par un bricoleur averti. Pour une installation sur toiture raccordée au réseau, un électricien certifié QualiPV est requis." },
  { q: "Quelles aides financières sont disponibles ?", a: "MaPrimeRénov', TVA réduite à 10 %, prime à l'autoconsommation, éco-prêt à taux zéro... Nos conseillers vous guident pour accéder à toutes les aides selon votre projet." },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={clsx("border rounded-xl transition-colors duration-200",
      open ? "border-solar-500/40 bg-solar-500/5" : "border-slate-800 bg-slate-900/50")}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-6 text-left">
        <span className="font-medium text-white pr-4">{q}</span>
        <ChevronDown className={clsx("w-5 h-5 flex-shrink-0 transition-transform duration-300 text-solar-400", open && "rotate-180")} />
      </button>
      {open && (
        <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed border-t border-slate-800 pt-4">{a}</div>
      )}
    </div>
  );
}

export default function FaqPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h1 className="section-title">Questions fréquentes</h1>
          <p className="section-sub mx-auto">Tout ce que vous devez savoir sur l'énergie solaire et nos produits.</p>
        </div>
        <div className="space-y-3">
          {faqData.map(({ q, a }) => <FaqItem key={q} q={q} a={a} />)}
        </div>
        <div className="mt-12 card p-8 text-center">
          <p className="text-slate-400 mb-4">Vous n'avez pas trouvé votre réponse ?</p>
          <a href="/contact" className="btn-primary">Posez-nous votre question</a>
        </div>
      </div>
    </div>
  );
}

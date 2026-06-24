import { Sun, Users, Leaf, Award } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "À propos" };

export default function AProposPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="max-w-3xl mb-20">
          <span className="text-solar-400 text-sm font-medium uppercase tracking-wider">Notre histoire</span>
          <h1 className="font-display text-5xl font-bold text-white mt-3 mb-6 leading-tight">
            Nés du soleil,<br />construits pour durer
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed">
            Fondée en 2012, Solar NewTech s'est donnée pour mission de rendre l'énergie solaire accessible
            à tous — particuliers, artisans et entreprises. Depuis plus de 10 ans, nous distribuons
            des équipements sélectionnés pour leur performance et leur longévité.
          </p>
        </div>

        {/* Valeurs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {[
            {
              icon: Leaf,
              title: "Engagement environnemental",
              desc: "Chaque installation contribue à réduire les émissions de CO₂. Nous croyons que la transition énergétique passe par des équipements accessibles et fiables.",
            },
            {
              icon: Users,
              title: "Accompagnement humain",
              desc: "Notre équipe de conseillers experts est disponible pour guider chaque projet, du dimensionnement à la mise en service.",
            },
            {
              icon: Award,
              title: "Qualité sans compromis",
              desc: "Nous ne référençons que des marques ayant prouvé leur fiabilité dans le temps. Rendement, durabilité, support — nos critères sont stricts.",
            },
            {
              icon: Sun,
              title: "Innovation continue",
              desc: "Nous suivons de près les avancées technologiques du secteur pour toujours vous proposer le meilleur de l'équipement photovoltaïque.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-8 flex gap-5">
              <div className="w-11 h-11 bg-solar-500/15 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                <Icon className="w-5 h-5 text-solar-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Chiffres */}
        <div className="card p-12 text-center">
          <h2 className="section-title mb-12">Solar NewTech en chiffres</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "2012", label: "Année de création" },
              { value: "500+", label: "Clients accompagnés" },
              { value: "15+", label: "Marques partenaires" },
              { value: "98 %", label: "Taux de satisfaction" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-display text-4xl font-bold text-solar-400 mb-2">{value}</div>
                <div className="text-slate-500 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

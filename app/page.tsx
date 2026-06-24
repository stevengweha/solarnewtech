import Link from "next/link";
import { Sun, Zap, Shield, Award, ArrowRight, Star, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";

async function getFeaturedProducts() {
  const { data } = await supabase
    .from("products")
    .select("*, categories(*)")
    .eq("featured", true)
    .eq("in_stock", true)
    .limit(6);
  return data ?? [];
}

async function getTestimonials() {
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .eq("published", true)
    .limit(3);
  return data ?? [];
}

export default async function HomePage() {
  const [products, testimonials] = await Promise.all([
    getFeaturedProducts(),
    getTestimonials(),
  ]);

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px]
                          bg-solar-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px]
                          bg-solar-500/8 rounded-full blur-2xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-solar-500/30
                          bg-solar-500/10 text-solar-400 text-sm font-medium mb-8">
            <Sun className="w-4 h-4" />
            Énergie solaire professionnelle
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-6">
            Captez chaque rayon,{" "}
            <span className="text-gradient">libérez votre énergie</span>
          </h1>

          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Panneaux solaires, onduleurs et batteries de haute performance.
            Des solutions photovoltaïques fiables pour particuliers et professionnels.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/produits" className="btn-primary text-base px-8 py-4">
              Voir le catalogue <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="btn-outline text-base px-8 py-4">
              Demander un devis gratuit
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-20">
            {[
              { value: "500+", label: "Clients satisfaits" },
              { value: "25 ans", label: "Garantie panneaux" },
              { value: "98%", label: "Taux satisfaction" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-display text-2xl font-bold text-solar-400">{value}</div>
                <div className="text-slate-500 text-xs mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600">
          <span className="text-xs uppercase tracking-widest">Découvrir</span>
          <div className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── AVANTAGES ─────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Pourquoi choisir Solar NewTech ?</h2>
            <p className="section-sub mx-auto">
              Des équipements sélectionnés pour leur performance, leur durabilité et leur rapport qualité-prix.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Haute performance",
                desc: "Nos panneaux atteignent jusqu'à 22 % de rendement — parmi les meilleurs du marché pour maximiser votre production."
              },
              {
                icon: Shield,
                title: "Garantie étendue",
                desc: "Jusqu'à 25 ans de garantie sur les panneaux, 5 ans sur les onduleurs. Un investissement sécurisé sur le long terme."
              },
              {
                icon: Award,
                title: "Marques certifiées",
                desc: "Nous sélectionnons uniquement des équipements certifiés TÜV, IEC et CE, testés dans les conditions les plus exigeantes."
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-8 group hover:glow-solar">
                <div className="w-12 h-12 bg-solar-500/15 rounded-xl flex items-center justify-center mb-5
                                group-hover:bg-solar-500/25 transition-colors">
                  <Icon className="w-6 h-6 text-solar-400" />
                </div>
                <h3 className="font-semibold text-white text-lg mb-3">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUITS VEDETTES ─────────────────────────────────────── */}
      {products.length > 0 && (
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="section-title mb-2">Nos produits phares</h2>
                <p className="section-sub">Les équipements les plus appréciés de notre catalogue.</p>
              </div>
              <Link href="/produits" className="btn-outline hidden sm:inline-flex">
                Tout voir <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p: any) => <ProductCard key={p.id} product={p} />)}
            </div>
            <div className="mt-8 text-center sm:hidden">
              <Link href="/produits" className="btn-outline">
                Voir tout le catalogue <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── PROCESSUS ─────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Comment ça marche ?</h2>
            <p className="section-sub mx-auto">De votre demande à l'installation, un accompagnement simple et transparent.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Demande de devis", desc: "Remplissez notre formulaire en ligne en quelques minutes." },
              { step: "02", title: "Étude personnalisée", desc: "Notre équipe analyse vos besoins et vous propose la solution idéale." },
              { step: "03", title: "Commande & livraison", desc: "Vous commandez, nous livrons sous 3 à 5 jours ouvrés." },
              { step: "04", title: "Mise en service", desc: "Profitez de votre installation et suivez votre production solaire." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative text-center">
                <div className="w-14 h-14 rounded-full bg-solar-500/15 border border-solar-500/30
                                flex items-center justify-center mx-auto mb-4">
                  <span className="font-display text-solar-400 font-bold">{step}</span>
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-slate-400 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TÉMOIGNAGES ───────────────────────────────────────────── */}
      {testimonials.length > 0 && (
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="section-title">Ce que disent nos clients</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t: any) => (
                <div key={t.id} className="card p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-solar-400 text-solar-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">"{t.content}"</p>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.author}</div>
                    {t.location && <div className="text-slate-500 text-xs">{t.location}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA FINAL ─────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="card p-12 glow-solar">
            <Sun className="w-12 h-12 text-solar-400 mx-auto mb-6" />
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              Prêt à passer à l'énergie solaire ?
            </h2>
            <p className="text-slate-400 mb-8">
              Obtenez un devis personnalisé gratuit en moins de 24 h. Sans engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary px-8 py-4">
                Obtenir un devis gratuit <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/produits" className="btn-outline px-8 py-4">
                Explorer le catalogue
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              {["Devis sous 24 h", "Sans engagement", "Conseil expert", "Livraison rapide"].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-solar-500" /> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Zap, Package, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Metadata } from "next";

async function getProduct(slug: string) {
  const { data } = await supabase
    .from("products")
    .select("*, categories(*)")
    .eq("slug", slug)
    .single();
  return data;
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = (await getProduct(params.slug)) as any;
  if (!product) return { title: "Produit introuvable" };
  return { title: product.name, description: product.description ?? undefined };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);
  if (!product) notFound();
  const { name, description, price, power_watts, image_url, in_stock, categories } = product as any;

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-10">
          <Link href="/produits" className="hover:text-solar-400 flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Catalogue
          </Link>
          <span>/</span>
          <span className="text-slate-300">{name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="relative aspect-square bg-slate-800 rounded-2xl overflow-hidden">
            {image_url ? (
              <Image src={image_url} alt={name} fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="w-24 h-24 text-slate-600" />
              </div>
            )}
          </div>

          <div className="flex flex-col">
            {categories && (
              <span className="text-solar-400 text-sm font-medium uppercase tracking-wider mb-2">
                {categories.name}
              </span>
            )}
            <h1 className="font-display text-3xl font-bold text-white mb-4">{name}</h1>
            {description && <p className="text-slate-400 leading-relaxed mb-6">{description}</p>}

            <div className="flex items-center gap-4 mb-6">
              <span className="font-display text-4xl font-bold text-white">
                {price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}
              </span>
              {power_watts && (
                <span className="flex items-center gap-1.5 badge bg-solar-500/15 text-solar-400 border border-solar-500/30 px-3 py-1.5 text-sm">
                  <Zap className="w-4 h-4" /> {power_watts} W
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 mb-8">
              <div className={`w-2 h-2 rounded-full ${in_stock ? "bg-green-400" : "bg-red-400"}`} />
              <span className={`text-sm ${in_stock ? "text-green-400" : "text-red-400"}`}>
                {in_stock ? "En stock — expédition sous 3-5 jours" : "Rupture de stock temporaire"}
              </span>
            </div>

            <Link href="/contact" className="btn-primary flex-1 justify-center py-4 mb-8 inline-flex">
              Demander un devis <ArrowRight className="w-5 h-5" />
            </Link>

            <div className="card p-5 space-y-3">
              {["Garantie fabricant incluse", "Certifié IEC & TÜV", "SAV réactif sous 48 h", "Livraison sécurisée"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-solar-500 flex-shrink-0" /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

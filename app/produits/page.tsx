import { Suspense } from "react";
import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Catalogue Produits" };

async function getProducts(categorySlug?: string) {
  let query = supabase
    .from("products")
    .select("*, categories(*)")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (categorySlug) {
    query = query.eq("categories.slug", categorySlug);
  }
  const { data } = await query;
  return data ?? [];
}

async function getCategories() {
  const { data } = await supabase.from("categories").select("*").order("name");
  return data ?? [];
}

export default async function ProduitsPage({
  searchParams,
}: {
  searchParams: { categorie?: string };
}) {
  const [products, categories] = await Promise.all([
    getProducts(searchParams.categorie),
    getCategories(),
  ]);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="section-title">Catalogue de produits</h1>
          <p className="section-sub">
            Équipements solaires sélectionnés pour leur fiabilité et leur performance.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          <a
            href="/produits"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              !searchParams.categorie
                ? "bg-solar-500 text-slate-950"
                : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
            }`}
          >
            Tous
          </a>
          {categories.map((cat: any) => (
            <a
              key={cat.id}
              href={`/produits?categorie=${cat.slug}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                searchParams.categorie === cat.slug
                  ? "bg-solar-500 text-slate-950"
                  : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
              }`}
            >
              {cat.name}
            </a>
          ))}
        </div>

        {/* Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((p: any) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="text-center py-24 text-slate-500">
            <p className="text-lg">Aucun produit trouvé dans cette catégorie.</p>
          </div>
        )}
      </div>
    </div>
  );
}

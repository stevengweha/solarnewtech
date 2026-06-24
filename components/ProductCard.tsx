import Link from "next/link";
import Image from "next/image";
import { Zap, Package } from "lucide-react";
import { clsx } from "clsx";
import type { Product, Category } from "@/types/database";

interface Props {
  product: Product & { categories?: Category | null };
}

export default function ProductCard({ product }: Props) {
  const { name, slug, description, price, power_watts, image_url, in_stock, featured, categories } = product;

  return (
    <Link href={`/produits/${slug}`} className="card group block hover:-translate-y-1 duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] bg-slate-800 overflow-hidden">
        {image_url ? (
          <Image
            src={image_url}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-16 h-16 text-slate-600" />
          </div>
        )}
        {featured && (
          <span className="absolute top-3 left-3 badge bg-solar-500/20 text-solar-400 border border-solar-500/30">
            ⭐ Populaire
          </span>
        )}
        {!in_stock && (
          <div className="absolute inset-0 bg-slate-950/70 flex items-center justify-center">
            <span className="badge bg-slate-800 text-slate-400 border border-slate-700 text-sm px-3 py-1">
              Rupture de stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {categories && (
          <span className="text-xs text-solar-400 font-medium uppercase tracking-wider">
            {categories.name}
          </span>
        )}
        <h3 className="font-semibold text-white mt-1 mb-2 group-hover:text-solar-400 transition-colors line-clamp-2">
          {name}
        </h3>
        {description && (
          <p className="text-slate-400 text-sm line-clamp-2 mb-3">{description}</p>
        )}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-xl font-bold text-white">
              {price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}
            </span>
          </div>
          {power_watts && (
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Zap className="w-3.5 h-3.5 text-solar-500" />
              {power_watts} W
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

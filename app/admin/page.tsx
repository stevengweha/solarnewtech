import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { Package, MessageSquare, Star, TrendingUp } from "lucide-react";
import Link from "next/link";

async function getStats() {
  const [products, contacts, testimonials] = await Promise.all([
    supabaseAdmin.from("products").select("id", { count: "exact", head: true }),
    supabaseAdmin.from("contact_requests").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabaseAdmin.from("testimonials").select("id", { count: "exact", head: true }).eq("published", false),
  ]);
  return {
    products: products.count ?? 0,
    newContacts: contacts.count ?? 0,
    pendingTestimonials: testimonials.count ?? 0,
  };
}

async function getRecentContacts() {
  const { data } = await supabaseAdmin
    .from("contact_requests")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);
  return data ?? [];
}

export default async function AdminDashboard() {
  const [stats, contacts] = await Promise.all([getStats(), getRecentContacts()]);

  const statCards = [
    { icon: Package, label: "Produits", value: stats.products, href: "/admin/products", color: "text-blue-400", bg: "bg-blue-400/10" },
    { icon: MessageSquare, label: "Demandes non traitées", value: stats.newContacts, href: "/admin/contacts", color: "text-solar-400", bg: "bg-solar-400/10" },
    { icon: Star, label: "Avis en attente", value: stats.pendingTestimonials, href: "/admin/testimonials", color: "text-purple-400", bg: "bg-purple-400/10" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-white">Tableau de bord</h1>
        <p className="text-slate-500 mt-1">Vue d'ensemble de votre site SolarTech</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {statCards.map(({ icon: Icon, label, value, href, color, bg }) => (
          <Link key={label} href={href}
            className="card p-6 flex items-center gap-4 hover:border-slate-600 transition-colors">
            <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
              <Icon className={`w-6 h-6 ${color}`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{value}</div>
              <div className="text-slate-500 text-sm">{label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent contacts */}
      <div className="card">
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <h2 className="font-semibold text-white">Dernières demandes de contact</h2>
          <Link href="/admin/contacts" className="text-sm text-solar-400 hover:text-solar-300">
            Voir tout →
          </Link>
        </div>
        <div className="divide-y divide-slate-800">
          {contacts.length === 0 ? (
            <p className="p-6 text-slate-500 text-sm">Aucune demande pour l'instant.</p>
          ) : contacts.map((c: any) => (
            <div key={c.id} className="p-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-medium text-white text-sm truncate">{c.name}</div>
                <div className="text-slate-500 text-xs">{c.email} {c.subject ? `· ${c.subject}` : ""}</div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className={`badge text-xs px-2 py-1 ${
                  c.status === "new" ? "bg-solar-500/20 text-solar-400 border border-solar-500/30" :
                  c.status === "in_progress" ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" :
                  "bg-green-500/20 text-green-400 border border-green-500/30"
                }`}>
                  {c.status === "new" ? "Nouveau" : c.status === "in_progress" ? "En cours" : "Traité"}
                </span>
                <span className="text-slate-600 text-xs">
                  {new Date(c.created_at).toLocaleDateString("fr-FR")}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
